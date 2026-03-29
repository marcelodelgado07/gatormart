USE team03db;

INSERT INTO categories (category_name) VALUES
('Books'),
('Electronics'),
('Furniture');

INSERT INTO posts (category_id, item_title, item_description, item_price, item_condition, post_status, image_url)
VALUES
(1, 'Java Book', 'Good condition Java textbook', 10.00, 'Good', 'active', 'https://placehold.co/400x300?text=Java+Book'),
(1, 'Math Book', 'Calculus textbook', 15.00, 'Good', 'active', 'https://placehold.co/400x300?text=Math+Book'),
(2, 'Laptop', 'Used laptop for sale', 300.00, 'Fair', 'active', 'https://placehold.co/400x300?text=Laptop'),
(3, 'Chair', 'Wooden chair', 25.00, 'Good', 'active', 'https://placehold.co/400x300?text=Chair');