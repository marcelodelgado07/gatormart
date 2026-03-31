CREATE DATABASE IF NOT EXISTS team03db;
USE team03db;

CREATE TABLE IF NOT EXISTS categories (
    category_id   INT          NOT NULL AUTO_INCREMENT,
    category_name VARCHAR(100) NOT NULL,
    PRIMARY KEY (category_id)
);

CREATE TABLE IF NOT EXISTS posts (
    post_id          INT           NOT NULL AUTO_INCREMENT,
    category_id      INT           NOT NULL,
    item_title       VARCHAR(200)  NOT NULL,
    item_description TEXT          NOT NULL,
    item_price       DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    item_condition   VARCHAR(50)   NOT NULL DEFAULT 'Good',
    post_status      VARCHAR(20)   NOT NULL DEFAULT 'active',
    image_url        VARCHAR(500)  DEFAULT NULL,
    created_at       TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (post_id),
    FOREIGN KEY (category_id) REFERENCES categories(category_id)
);