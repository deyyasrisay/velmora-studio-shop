package studio.velmora.app;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.print.PrintManager;
import android.util.Base64;
import android.webkit.CookieManager;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.ProgressBar;
import android.widget.Toast;
import java.io.OutputStream;
import java.util.ArrayList;

public final class MainActivity extends Activity {
    private static final String ORIGIN="https://velmora-studio-yazi.jocosecarol4.chatgpt.site";
    private static final int PICK_IMAGES=101, SAVE_PDF=102;
    private WebView web;
    private ProgressBar progress;
    private ValueCallback<Uri[]> imageCallback;
    private byte[] pendingPdf;
    private volatile boolean trustedPage;

    private boolean trusted(Uri uri) {
        return uri!=null && "https".equals(uri.getScheme()) && "velmora-studio-yazi.jocosecarol4.chatgpt.site".equals(uri.getHost());
    }

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().setStatusBarColor(Color.rgb(33,26,21));
        getWindow().setNavigationBarColor(Color.rgb(33,26,21));
        FrameLayout root=new FrameLayout(this);
        root.setBackgroundColor(Color.rgb(33,26,21));
        root.setOnApplyWindowInsetsListener((view,insets)->{
            view.setPadding(insets.getSystemWindowInsetLeft(),insets.getSystemWindowInsetTop(),insets.getSystemWindowInsetRight(),insets.getSystemWindowInsetBottom());
            return insets.consumeSystemWindowInsets();
        });
        try{web=new WebView(this);}catch(Throwable unavailable){setContentView(root);new AlertDialog.Builder(this).setTitle("Browser component unavailable").setMessage("Update Android System WebView or Chrome, then reopen VELMORA. You can also continue on the website.").setPositiveButton("Open website",(d,w)->openOutside(Uri.parse(ORIGIN))).setNegativeButton("Close",(d,w)->finish()).show();return;}
        web.setBackgroundColor(Color.rgb(33,26,21));
        root.addView(web,new FrameLayout.LayoutParams(-1,-1));
        progress=new ProgressBar(this,null,android.R.attr.progressBarStyleHorizontal);
        root.addView(progress,new FrameLayout.LayoutParams(-1,6));
        setContentView(root);
        WebSettings settings=web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(true);
        settings.setSupportZoom(true);
        settings.setBuiltInZoomControls(true);
        settings.setDisplayZoomControls(false);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(true);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setSafeBrowsingEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(true);
        settings.setSupportMultipleWindows(false);
        CookieManager.getInstance().setAcceptThirdPartyCookies(web,false);
        web.addJavascriptInterface(new NativeActions(),"VelmoraAndroid");
        web.setWebViewClient(new WebViewClient(){
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request){
                Uri uri=request.getUrl();
                if(trusted(uri) && !uri.getPath().endsWith(".apk") && !uri.getPath().endsWith(".zip"))return false;
                if("https".equals(uri.getScheme())||"mailto".equals(uri.getScheme()))openOutside(uri);
                return true;
            }
            @Override public void onPageStarted(WebView view,String url,android.graphics.Bitmap icon){trustedPage=trusted(Uri.parse(url));progress.setVisibility(ProgressBar.VISIBLE);}
            @Override public void onPageFinished(WebView view,String url){
                trustedPage=trusted(Uri.parse(url));
                if(trustedPage)view.evaluateJavascript("window.print=function(){window.VelmoraAndroid.printInvoice();};document.documentElement.dataset.androidApp='true';",null);
            }
            @Override public void onReceivedError(WebView view,WebResourceRequest request,WebResourceError error){
                if(!request.isForMainFrame())return;
                new AlertDialog.Builder(MainActivity.this).setTitle("Connection unavailable")
                    .setMessage("Connect to the internet to load VELMORA Studio. Your saved demo data stays on this device.")
                    .setPositiveButton("Retry",(d,w)->web.loadUrl(ORIGIN+"/#/"))
                    .setNegativeButton("Open in browser",(d,w)->openOutside(Uri.parse(ORIGIN))).show();
            }
        });
        web.setWebChromeClient(new WebChromeClient(){
            @Override public void onProgressChanged(WebView view,int value){progress.setProgress(value);progress.setVisibility(value==100?ProgressBar.GONE:ProgressBar.VISIBLE);}
            @Override public boolean onShowFileChooser(WebView view,ValueCallback<Uri[]> callback,FileChooserParams params){
                if(!trustedPage)return false;
                if(imageCallback!=null)imageCallback.onReceiveValue(null);
                imageCallback=callback;
                Intent intent=new Intent(Intent.ACTION_GET_CONTENT).setType("image/*").addCategory(Intent.CATEGORY_OPENABLE);
                intent.putExtra(Intent.EXTRA_ALLOW_MULTIPLE,true);
                try{startActivityForResult(Intent.createChooser(intent,"Choose design images"),PICK_IMAGES);}catch(Exception e){imageCallback.onReceiveValue(null);imageCallback=null;}
                return true;
            }
        });
        web.setDownloadListener((url,agent,disposition,type,length)->{
            Uri uri=Uri.parse(url);
            if(trusted(uri))openOutside(uri);else Toast.makeText(this,"Use the invoice Download PDF button to save your PDF.",Toast.LENGTH_LONG).show();
        });
        if(state==null||web.restoreState(state)==null)web.loadUrl(ORIGIN+"/#/");
    }

    private void openOutside(Uri uri){try{startActivity(new Intent(Intent.ACTION_VIEW,uri));}catch(Exception e){Toast.makeText(this,"No app can open this link.",Toast.LENGTH_SHORT).show();}}

    private final class NativeActions {
        @JavascriptInterface public void savePdf(String filename,String encoded){
            if(!trustedPage||encoded==null||encoded.length()>14000000)return;
            final byte[] bytes;
            try{bytes=Base64.decode(encoded,Base64.DEFAULT);}catch(Exception e){return;}
            if(bytes.length<5||bytes[0]!='%'||bytes[1]!='P'||bytes[2]!='D'||bytes[3]!='F')return;
            final String safe=(filename==null?"VELMORA-invoice.pdf":filename.replaceAll("[^A-Za-z0-9._-]","_"));
            runOnUiThread(()->{
                if(pendingPdf!=null){Toast.makeText(MainActivity.this,"Finish saving the previous invoice first.",Toast.LENGTH_SHORT).show();return;}
                pendingPdf=bytes;
                Intent save=new Intent(Intent.ACTION_CREATE_DOCUMENT).setType("application/pdf").addCategory(Intent.CATEGORY_OPENABLE).putExtra(Intent.EXTRA_TITLE,safe);
                try{startActivityForResult(save,SAVE_PDF);}catch(Exception e){pendingPdf=null;Toast.makeText(MainActivity.this,"Could not open the PDF save picker.",Toast.LENGTH_LONG).show();}
            });
        }
        @JavascriptInterface public void printInvoice(){
            if(!trustedPage)return;
            runOnUiThread(()->{PrintManager manager=(PrintManager)getSystemService(PRINT_SERVICE);if(manager!=null)manager.print("VELMORA invoice",web.createPrintDocumentAdapter("VELMORA invoice"),null);});
        }
    }

    @Override protected void onActivityResult(int request,int result,Intent data){
        super.onActivityResult(request,result,data);
        if(request==PICK_IMAGES&&imageCallback!=null){
            ArrayList<Uri> uris=new ArrayList<>();
            if(result==RESULT_OK&&data!=null){if(data.getClipData()!=null){for(int i=0;i<Math.min(12,data.getClipData().getItemCount());i++)uris.add(data.getClipData().getItemAt(i).getUri());}else if(data.getData()!=null)uris.add(data.getData());}
            imageCallback.onReceiveValue(uris.isEmpty()?null:uris.toArray(new Uri[0]));imageCallback=null;
        }
        if(request==SAVE_PDF){
            final byte[] bytes=pendingPdf;pendingPdf=null;
            if(result==RESULT_OK&&data!=null&&data.getData()!=null&&bytes!=null){
                final Uri uri=data.getData();
                new Thread(()->{try(OutputStream out=getContentResolver().openOutputStream(uri)){if(out==null)throw new Exception();out.write(bytes);runOnUiThread(()->Toast.makeText(this,"Invoice PDF saved.",Toast.LENGTH_LONG).show());}catch(Exception e){runOnUiThread(()->Toast.makeText(this,"PDF could not be saved. Please try again.",Toast.LENGTH_LONG).show());}}).start();
            }
        }
    }
    @Override protected void onSaveInstanceState(Bundle state){super.onSaveInstanceState(state);if(web!=null)web.saveState(state);}
    @Override public void onBackPressed(){if(web!=null&&web.canGoBack())web.goBack();else super.onBackPressed();}
    @Override protected void onPause(){if(web!=null){web.onPause();web.pauseTimers();}super.onPause();}
    @Override protected void onResume(){super.onResume();if(web!=null){web.onResume();web.resumeTimers();}}
    @Override protected void onDestroy(){if(imageCallback!=null)imageCallback.onReceiveValue(null);if(web!=null){web.removeJavascriptInterface("VelmoraAndroid");web.destroy();}super.onDestroy();}
}
