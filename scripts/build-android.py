"""Compile a small universal Android WebView APK with official Android SDK tools."""
from pathlib import Path
import os, subprocess, secrets, zipfile, json, hashlib

ROOT=Path(__file__).resolve().parent.parent
JDK=next((ROOT/'.tooling/jdk').glob('*/bin/javac.exe')).parent.parent
TOOLS=ROOT/'.tooling/build-tools/android-15'
PLATFORM=ROOT/'.tooling/platform/android-35/android.jar'
BUILD=ROOT/'android/build'
for name in ['classes','generated','dex']: (BUILD/name).mkdir(parents=True,exist_ok=True)
env=os.environ.copy();env['JAVA_HOME']=str(JDK)
def run(*args):
    result=subprocess.run([str(a) for a in args],cwd=ROOT,env=env,check=True,capture_output=True,text=True)
    if result.stdout.strip(): print(result.stdout.strip(),flush=True)
    if result.stderr.strip(): print(result.stderr.strip(),flush=True)

run(TOOLS/'aapt2.exe','compile','--dir',ROOT/'android/res','-o',BUILD/'resources.zip')
run(TOOLS/'aapt2.exe','link','-o',BUILD/'unsigned.apk','-I',PLATFORM,'--manifest',ROOT/'android/AndroidManifest.xml','--java',BUILD/'generated','--auto-add-overlay',BUILD/'resources.zip')
sources=list((ROOT/'android/src').rglob('*.java'))+list((BUILD/'generated').rglob('*.java'))
run(JDK/'bin/javac.exe','-encoding','UTF-8','-source','8','-target','8','-classpath',PLATFORM,'-d',BUILD/'classes',*sources)
run(JDK/'bin/java.exe','-cp',TOOLS/'lib/d8.jar','com.android.tools.r8.D8','--lib',PLATFORM,'--min-api','26','--output',BUILD/'dex',*list((BUILD/'classes').rglob('*.class')))
with zipfile.ZipFile(BUILD/'unsigned.apk','a',zipfile.ZIP_DEFLATED) as apk:
    for dex in (BUILD/'dex').glob('*.dex'): apk.write(dex,dex.name)
run(TOOLS/'zipalign.exe','-p','-f','4',BUILD/'unsigned.apk',BUILD/'aligned.apk')

# Signing material is retained locally for future APK updates, never included in a public build or ZIP.
private=ROOT/'.android-signing';private.mkdir(exist_ok=True)
password=private/'password.txt';keystore=private/'velmora-release.jks'
if not password.exists():password.write_text(secrets.token_urlsafe(32),encoding='utf-8')
env['VELMORA_KEY_PASSWORD']=password.read_text(encoding='utf-8').strip()
if not keystore.exists():
    run(JDK/'bin/keytool.exe','-genkeypair','-keystore',keystore,'-storetype','PKCS12','-alias','velmora','-keyalg','RSA','-keysize','2048','-validity','10000','-dname','CN=VELMORA Studio, OU=Demo Application','-storepass:env','VELMORA_KEY_PASSWORD','-keypass:env','VELMORA_KEY_PASSWORD')
destination=ROOT/'public/downloads/VELMORA-Studio-Android.apk';destination.parent.mkdir(parents=True,exist_ok=True)
run(JDK/'bin/java.exe','-jar',TOOLS/'lib/apksigner.jar','sign','--ks',keystore,'--ks-key-alias','velmora','--ks-pass','env:VELMORA_KEY_PASSWORD','--key-pass','env:VELMORA_KEY_PASSWORD','--v4-signing-enabled','false','--out',destination,BUILD/'aligned.apk')
run(JDK/'bin/java.exe','-jar',TOOLS/'lib/apksigner.jar','verify','--verbose',destination)
run(TOOLS/'zipalign.exe','-c','-v','4',destination)
run(TOOLS/'aapt.exe','dump','badging',destination)
with zipfile.ZipFile(destination) as z:
    assert z.testzip() is None
    assert 'classes.dex' in z.namelist()
    assert not any(name.endswith(('.java','.jks','.txt')) for name in z.namelist())
import re
release={'version':re.search(r'versionName="([^"]+)"',(ROOT/'android/AndroidManifest.xml').read_text()).group(1),'package':'studio.velmora.app','minAndroid':'8.0','targetSDK':35,'universalJavaPackage':True,'requiresCurrentWebView':True,'internetRequired':True,'apk':destination.name,'sha256':hashlib.sha256(destination.read_bytes()).hexdigest(),'size':destination.stat().st_size}
(destination.parent/'android-release.json').write_text(json.dumps(release,indent=2))
print(json.dumps({'apk':str(destination),'bytes':release['size'],'sha256':release['sha256'],'signature':'verified','minAndroid':'8.0','targetSDK':35}))
