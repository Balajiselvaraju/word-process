📌 Description

This project is a simple web application that allows users to enter a paragraph, process the text, and store the results in a MySQL database. It demonstrates frontend, backend, and database integration using JavaScript and Node.js.

🚀 Features

Enter paragraph using a textbox

Split text into words

Display words one by one

Add horizontal line after every 3 words

Calculate:

Total Words

Longest Word

Shortest Word

Most Repeated Word

Date & Time

Save processed data to MySQL

REST API integration using Node.js

🛠️ Technologies Used

Frontend: HTML, JavaScript, Bootstrap

Backend: Node.js, Express.js

Database: MySQL

⚙️ How It Works

User enters a paragraph

Clicks Process

Text is analyzed using JavaScript

Results are displayed on screen

Clicks Save

Data is sent to backend using API

Backend stores data in MySQL

🗄️ Database Structure



Table: text_analysis



Column Name	Description

id	Auto increment ID

paragraph	User input text

process	Processed result
date	Current date

time	Current time

🔌 API Endpoint

Save Data

URL: /api/save

Method: POST

▶️ How to Run

1. Start Backend

node server.js

2. Open Frontend



Open index.html in browser



3. Use Application

Enter text

Click Process

Click Save.



