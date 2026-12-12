CREATE TABLE IF NOT EXISTS products (id TEXT PRIMARY KEY, data TEXT NOT NULL, revision INTEGER NOT NULL DEFAULT 1, writer TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS variants (product_id TEXT NOT NULL REFERENCES products(id), size TEXT NOT NULL, color TEXT NOT NULL, stock INTEGER NOT NULL CHECK(stock>=0), PRIMARY KEY(product_id,size,color));
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, email TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL, salt TEXT NOT NULL, data TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id), expires INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS orders (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, request_id TEXT NOT NULL, data TEXT NOT NULL, status TEXT NOT NULL, UNIQUE(user_id,request_id));
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS order_items (order_id TEXT NOT NULL REFERENCES orders(id), product_id TEXT NOT NULL REFERENCES products(id), size TEXT NOT NULL, color TEXT NOT NULL, quantity INTEGER NOT NULL CHECK(quantity>0), PRIMARY KEY(order_id,product_id,size,color));
--> statement-breakpoint
CREATE TRIGGER IF NOT EXISTS reserve_inventory BEFORE INSERT ON order_items BEGIN UPDATE variants SET stock=stock-NEW.quantity WHERE product_id=NEW.product_id AND size=NEW.size AND color=NEW.color AND stock>=NEW.quantity; SELECT CASE WHEN changes()!=1 THEN RAISE(ABORT,'INSUFFICIENT_STOCK') END; UPDATE products SET revision=revision+1 WHERE id=NEW.product_id; END;
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS reviews (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, product_id TEXT NOT NULL REFERENCES products(id), order_id TEXT, rating INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5), data TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'published', sample INTEGER NOT NULL DEFAULT 0, UNIQUE(user_id,product_id));
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS helpful (review_id TEXT NOT NULL REFERENCES reviews(id), user_id TEXT NOT NULL, PRIMARY KEY(review_id,user_id));
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS contacts (id TEXT PRIMARY KEY, data TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'New');
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, data TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS limits (key TEXT PRIMARY KEY, count INTEGER NOT NULL, expires INTEGER NOT NULL);
