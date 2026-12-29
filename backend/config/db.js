const mysql = require('mysql2');
require('dotenv').config();

console.log('🔌 Initializing database connection...');
console.log('Database Config:', {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    database: process.env.DB_NAME,
    passwordSet: process.env.DB_PASSWORD ? 'Yes' : 'No'
});

// For MySQL 9.3, we need to specify the authentication plugin
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    enableKeepAlive: true,
    keepAliveInitialDelay: 0,
    // Add these for MySQL 9.3
    authPlugins: {
        mysql_clear_password: () => () => Buffer.from(process.env.DB_PASSWORD + '\0')
    }
});

// Test the connection
pool.getConnection((err, connection) => {
    if (err) {
        console.error('❌ Database connection failed!');
        console.error('Error code:', err.code);
        console.error('Error message:', err.message);
        
        if (err.code === 'ER_ACCESS_DENIED_ERROR') {
            console.error('\n🔑 Access denied! Let\'s fix this:');
            console.error('1. MySQL username:', process.env.DB_USER);
            console.error('2. MySQL password:', process.env.DB_PASSWORD ? '******' : 'empty');
            console.error('\n💡 Quick fix: Open MySQL as Administrator and run:');
            console.error('   ALTER USER \'root\'@\'localhost\' IDENTIFIED WITH mysql_native_password BY \'root\';');
            console.error('   FLUSH PRIVILEGES;');
        }
        return;
    }
    
    console.log('✅ Database connected successfully!');
    console.log(`📊 Connected to database: ${process.env.DB_NAME}`);
    connection.release();
});

const promisePool = pool.promise();
module.exports = promisePool;