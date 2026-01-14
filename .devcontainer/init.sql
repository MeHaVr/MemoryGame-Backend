-- Attempt to drop users if they exist to avoid errors
DROP USER IF EXISTS 'devel'@'localhost';
DROP USER IF EXISTS 'devel'@'%';
FLUSH PRIVILEGES;

-- Create devel user that can connect from any host
CREATE USER 'devel'@'%' IDENTIFIED BY 'devel';
GRANT ALL PRIVILEGES ON *.* TO 'devel'@'%';

-- Create devel user that can connect locally
-- Note that localhost is not covered by %
CREATE USER 'devel'@'localhost' IDENTIFIED BY 'devel';
GRANT ALL PRIVILEGES ON *.* TO 'devel'@'localhost';

-- Reload privileges
FLUSH PRIVILEGES;

CREATE SCHEMA development;