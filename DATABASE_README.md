# 🗄️ Episcopal Diocese of Central Philippines (EDCP) — Database Documentation & README

Welcome to the official database architecture guide for the **Episcopal Diocese of Central Philippines (EDCP)** web platform and administrative backend system.

---

## 📌 Database Overview

- **Database Name**: `edcp_database`
- **Database Engine**: MySQL 5.7+ / 8.0+ / MariaDB
- **Character Set**: `utf8mb4` (collation `utf8mb4_unicode_ci`)
- **SQL Dump File**: [`edcp_database.sql`](file:///g:/Projects/Cen%20Dio/edcp_database.sql)

---

## 🔑 Pre-Configured Administrative Logins (`admin_users`)

The system comes pre-seeded with two default administrative accounts:

| ID | Username | Role | Email | Password |
|---|---|---|---|---|
| **1** | `edcpadmin` | Super Admin | `admin@edcp.ph` | **`Edcpadmin2026`** |
| **2** | `edcpadmin2026` | Diocesan Secretariat | `secretariat@edcp.ph` | **`Edcpadmin123`** |

---

## 📐 Relational Database Schema & Table Structure

The database consists of **11 normalized tables** mapped directly to the frontend website and admin panel pages:

```
                          ┌──────────────────────────┐
                          │       admin_users        │
                          └──────────────────────────┘
                                       
 ┌─────────────────────────┐  ┌─────────────────────────┐  ┌─────────────────────────┐
 │    diocesan_history     │  │     bishop_profile      │  │    bishop_succession    │
 └─────────────────────────┘  └─────────────────────────┘  └─────────────────────────┘

 ┌─────────────────────────┐  ┌─────────────────────────┐  ┌─────────────────────────┐
 │        churches         │  │      news_articles      │  │         events          │
 └─────────────────────────┘  └─────────────────────────┘  └─────────────────────────┘

 ┌─────────────────────────┐                               ┌─────────────────────────┐
 │   messages_inquiries    │                               │   downloadable_forms    │
 └─────────────────────────┘                               └─────────────────────────┘

                     ┌───────────────────────────────────┐
                     │           photo_albums            │
                     └─────────────────┬─────────────────┘
                                       │ (1 to Many FK)
                                       ▼
                     ┌───────────────────────────────────┐
                     │           album_photos            │
                     └───────────────────────────────────┘
```

---

### 📋 Table Dictionary & Schema Details

#### 1. `admin_users` — System Administrative Accounts
Stores administrative credentials and role-based permissions for logging into the admin portal (`admin_login.html`).

| Column | Data Type | Key / Constraint | Description |
|---|---|---|---|
| `id` | `INT UNSIGNED` | `PRIMARY KEY AUTO_INCREMENT` | Unique user ID |
| `username` | `VARCHAR(50)` | `NOT NULL UNIQUE` | Admin username login |
| `email` | `VARCHAR(100)` | `NOT NULL UNIQUE` | Admin email address |
| `password_hash` | `VARCHAR(255)` | `NOT NULL` | Hashed password string |
| `plain_password_reference` | `VARCHAR(100)` | `NULL` | Reference setup note |
| `full_name` | `VARCHAR(100)` | `NOT NULL` | Display name of administrator |
| `phone` | `VARCHAR(50)` | `NULL` | Contact phone number |
| `bio` | `TEXT` | `NULL` | Ministry or official biography notes |
| `avatar_url` | `VARCHAR(255)` | `NULL` | Profile photo image path |
| `role` | `VARCHAR(50)` | `NOT NULL DEFAULT 'Administrator'` | Access level (Super Admin, Secretariat) |
| `created_at` | `TIMESTAMP` | `DEFAULT CURRENT_TIMESTAMP` | Account creation timestamp |

---

#### 2. `diocesan_history` — Diocesan Historical Narrative
Powers the **History Page** (`admin_history.html` & `history.html`).

| Column | Data Type | Key | Description |
|---|---|---|---|
| `id` | `INT UNSIGNED` | `PRIMARY KEY` | History record ID |
| `title` | `VARCHAR(255)` | `NOT NULL` | Article title |
| `period_years` | `VARCHAR(50)` | `NOT NULL` | Timeline span (e.g. 1971 - Present) |
| `hero_image` | `VARCHAR(255)` | `NULL` | Cover photo filename |
| `body_content` | `LONGTEXT` | `NOT NULL` | Full historical narrative |

---

#### 3. `bishop_profile` — Current Incumbent Bishop
Powers the **Bishop's Profile Page** (`admin_bishop.html` & `bishop.html`).

| Column | Data Type | Key | Description |
|---|---|---|---|
| `id` | `INT UNSIGNED` | `PRIMARY KEY` | Profile record ID |
| `bishop_name` | `VARCHAR(150)` | `NOT NULL` | Name of incumbent bishop |
| `episcopate_title` | `VARCHAR(150)` | `NOT NULL` | Title (Diocesan Bishop) |
| `installation_date` | `DATE` | `NOT NULL` | Date installed |
| `picture_url` | `VARCHAR(255)` | `NULL` | Bishop portrait photo |
| `motto` | `VARCHAR(255)` | `NULL` | Episcopal motto |
| `biography_content` | `LONGTEXT` | `NOT NULL` | Full biography |

---

#### 4. `bishop_succession` — Historical Lineage of Bishops
Powers the **Succession of Bishops Page** (`admin_succession.html`).

| Column | Data Type | Key | Description |
|---|---|---|---|
| `id` | `INT UNSIGNED` | `PRIMARY KEY` | Record ID |
| `ordinal_rank` | `INT UNSIGNED` | `NOT NULL` | Ordinal position (1st, 2nd, 3rd Bishop) |
| `bishop_name` | `VARCHAR(150)` | `NOT NULL` | Full bishop name |
| `installation_date` | `DATE` | `NOT NULL` | Date installed |
| `year_start` | `INT UNSIGNED` | `NOT NULL` | Year episcopate started |
| `year_end` | `INT UNSIGNED` | `NULL` | Year episcopate ended (NULL if current) |
| `is_current` | `TINYINT(1)` | `DEFAULT 0` | Flag: 1 = Current Bishop |
| `years_in_service` | `VARCHAR(50)` | `NOT NULL` | Auto-calculated duration text (e.g. 9 Years) |

---

#### 5. `churches` — Parish Directory & Map Coordinates
Powers the **Churches Directory Page** (`admin_churches.html` & `churches.html`).

| Column | Data Type | Key | Description |
|---|---|---|---|
| `id` | `INT UNSIGNED` | `PRIMARY KEY` | Church ID |
| `church_name` | `VARCHAR(255)` | `NOT NULL` | Name of Church |
| `category` | `ENUM(...)` | `NOT NULL` | 'diocesan cathedral', 'parish', 'mission station', 'preaching station' |
| `street` | `VARCHAR(255)` | `NULL` | Street line |
| `number` | `VARCHAR(50)` | `NULL` | Building/House number |
| `postal_code` | `VARCHAR(20)` | `NULL` | Postal code |
| `city` | `VARCHAR(100)` | `NOT NULL` | City/Municipality |
| `province` | `VARCHAR(100)` | `NOT NULL` | Province |
| `full_address` | `TEXT` | `NOT NULL` | Concatenated address for Google Maps query |
| `contact_number` | `VARCHAR(100)` | `NULL` | Phone contact |
| `email` | `VARCHAR(100)` | `NULL` | Parish email |
| `parish_priest` | `VARCHAR(150)` | `NULL` | Rector / Priest-in-charge |
| `latitude` | `DECIMAL(10,8)` | `NULL` | Map coordinate latitude |
| `longitude` | `DECIMAL(11,8)` | `NULL` | Map coordinate longitude |

---

#### 6. `news_articles` — News & Press Releases
Powers the **News Page** (`admin_news.html` & `news.html`).

| Column | Data Type | Key | Description |
|---|---|---|---|
| `id` | `INT UNSIGNED` | `PRIMARY KEY` | Article ID |
| `title` | `VARCHAR(255)` | `NOT NULL` | News headline |
| `category` | `VARCHAR(100)` | `NOT NULL` | News category tag |
| `publication_date` | `DATE` | `NOT NULL` | Publication date |
| `picture_url` | `VARCHAR(255)` | `NULL` | Banner photo |
| `news_content` | `LONGTEXT` | `NOT NULL` | Article body text |

---

#### 7. `events` — Diocesan Event Calendar & Liturgical Schedule
Powers the **Events Page** (`admin_events.html` & `events.html`).

| Column | Data Type | Key | Description |
|---|---|---|---|
| `id` | `INT UNSIGNED` | `PRIMARY KEY` | Event ID |
| `event_name` | `VARCHAR(255)` | `NOT NULL` | Event title |
| `event_date` | `DATE` | `NOT NULL` | Start Date of event |
| `event_end_date` | `DATE` | `NULL` | Optional End Date for multi-day events |
| `start_time_hour` | `INT UNSIGNED` | `NOT NULL` | Start Hour (01-12) |
| `start_time_minute` | `INT UNSIGNED` | `NOT NULL` | Start Minute (00-55) |
| `start_time_ampm` | `ENUM('AM','PM')` | `NOT NULL` | AM or PM |
| `end_time_hour` | `INT UNSIGNED` | `NOT NULL` | End Hour (01-12) |
| `end_time_minute` | `INT UNSIGNED` | `NOT NULL` | End Minute (00-55) |
| `end_time_ampm` | `ENUM('AM','PM')` | `NOT NULL` | AM or PM |
| `start_time_formatted` | `VARCHAR(50)` | `NOT NULL` | e.g. 09:00 AM |
| `end_time_formatted` | `VARCHAR(50)` | `NOT NULL` | e.g. 11:30 AM |
| `venue_location` | `VARCHAR(255)` | `NOT NULL` | Venue address |
| `organizer` | `VARCHAR(150)` | `NOT NULL` | Host organization |

---

#### 8. `photo_albums` — Visual Gallery Event Collections
Powers the **Gallery Page** (`admin_gallery.html` & `gallery.html`).

| Column | Data Type | Key | Description |
|---|---|---|---|
| `id` | `INT UNSIGNED` | `PRIMARY KEY` | Album ID |
| `album_title` | `VARCHAR(255)` | `NOT NULL` | Album title |
| `category` | `VARCHAR(100)` | `NOT NULL` | Category tag |
| `event_date` | `DATE` | `NOT NULL` | Date of event |
| `location` | `VARCHAR(255)` | `NOT NULL` | Location venue |
| `cover_image_url` | `VARCHAR(255)` | `NOT NULL` | Main cover thumbnail photo |
| `photo_count` | `INT UNSIGNED` | `DEFAULT 1` | Total count of photos in album |

---

#### 9. `album_photos` — Individual Photos in Photo Albums
Child table for multi-photo batch uploads linked to `photo_albums`.

| Column | Data Type | Key / Constraint | Description |
|---|---|---|---|
| `id` | `INT UNSIGNED` | `PRIMARY KEY` | Photo ID |
| `album_id` | `INT UNSIGNED` | `FOREIGN KEY (photo_albums.id) ON DELETE CASCADE` | Parent album reference |
| `photo_url` | `VARCHAR(255)` | `NOT NULL` | Image file path |
| `caption` | `VARCHAR(255)` | `NULL` | Optional caption |

---

#### 10. `messages_inquiries` — Contact Form Submissions
Powers the **Messages Inbox** (`admin_messages.html`).

| Column | Data Type | Key | Description |
|---|---|---|---|
| `id` | `INT UNSIGNED` | `PRIMARY KEY` | Message ID |
| `sender_name` | `VARCHAR(150)` | `NOT NULL` | Sender full name |
| `sender_email` | `VARCHAR(100)` | `NOT NULL` | Email address |
| `sender_phone` | `VARCHAR(50)` | `NULL` | Phone number |
| `category` | `VARCHAR(100)` | `NOT NULL` | Inquiry topic category |
| `subject` | `VARCHAR(255)` | `NOT NULL` | Subject header |
| `message_body` | `LONGTEXT` | `NOT NULL` | Full inquiry message content |
| `is_unread` | `TINYINT(1)` | `DEFAULT 1` | Read status: 1 = Unread, 0 = Read |
| `received_at` | `TIMESTAMP` | `DEFAULT CURRENT_TIMESTAMP` | Time received |

---

#### 11. `downloadable_forms` — Diocesan Documents & Resources
Powers the **Downloadable Forms Page** (`admin_forms.html`).

| Column | Data Type | Key | Description |
|---|---|---|---|
| `id` | `INT UNSIGNED` | `PRIMARY KEY` | Form ID |
| `form_title` | `VARCHAR(255)` | `NOT NULL` | Form title |
| `category` | `VARCHAR(100)` | `NOT NULL` | Category (Sacramental, Finance, etc.) |
| `file_url` | `VARCHAR(255)` | `NOT NULL` | PDF/Excel file path |
| `file_size` | `VARCHAR(50)` | `NULL` | e.g. 1.2 MB |
| `download_count` | `INT UNSIGNED` | `DEFAULT 0` | Total downloads |

---

## 🔌 PHP Database Connection Example (`db.php`)

If connecting via PHP/PDO:

```php
<?php
// db.php - Database Connection Configuration
$host = '127.0.0.1';
$db   = 'edcp_database';
$user = 'root';
$pass = '';
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
     $pdo = new PDO($dsn, $user, $pass, $options);
} catch (\PDOException $e) {
     throw new \PDOException($e->getMessage(), (int)$e->getCode());
}
?>
```

---

## 🛠️ Step-by-Step Setup Guide

### Option 1: Using phpMyAdmin
1. Open **phpMyAdmin** in your browser (`http://localhost/phpmyadmin`).
2. Click on the **Import** tab at the top.
3. Choose the [`edcp_database.sql`](file:///g:/Projects/Cen%20Dio/edcp_database.sql) file.
4. Click **Go**. The database `edcp_database` and all tables will be populated automatically!

### Option 2: Using MySQL Command Line
Run the following command in your terminal:
```bash
mysql -u root -p < edcp_database.sql
```
