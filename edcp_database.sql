-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `edcp_database`
--
CREATE DATABASE IF NOT EXISTS `edcp_database` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `edcp_database`;

-- --------------------------------------------------------

--
-- Table structure for table `admin_users`
--

CREATE TABLE `admin_users` (
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password_hash` varchar(255) NOT NULL COMMENT 'Hashed password string',
  `plain_password_reference` varchar(100) DEFAULT NULL COMMENT 'Initial setup reference',
  `full_name` varchar(100) NOT NULL,
  `phone` varchar(50) DEFAULT NULL COMMENT 'Contact phone number',
  `bio` text DEFAULT NULL COMMENT 'Ministry or official biography notes',
  `avatar_url` varchar(255) DEFAULT NULL COMMENT 'Profile photo image path',
  `role` varchar(50) NOT NULL DEFAULT 'Administrator',
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Seed administrative accounts only
--

INSERT INTO `admin_users` (`id`, `username`, `email`, `password_hash`, `plain_password_reference`, `full_name`, `role`) VALUES
(1, 'edcpadmin', 'admin@edcp.ph', '$2y$10$w8.SjO/YF4JkHk9/x.g1..bJ0yXj9dF.9vK7GZ8v6G4hQ.1gK3eS2', 'Edcpadmin2026', 'Diocesan Administrator', 'Super Admin'),
(2, 'edcpadmin2026', 'secretariat@edcp.ph', '$2y$10$x7.RkP/XE3IjGj8/w.f0..aI9xWi8cE.8uJ6FY7u5F3gP.0fJ2dR1', 'Edcpadmin123', 'Secretariat Admin', 'Admin');

-- --------------------------------------------------------

--
-- Table structure for table `diocese_info`
--

CREATE TABLE `diocese_info` (
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `diocese_name` varchar(255) NOT NULL COMMENT 'Name of the Diocese',
  `logo_url` varchar(255) DEFAULT NULL COMMENT 'Uploaded logo image path',
  `address` text NOT NULL COMMENT 'Complete physical office address',
  `contact_number` varchar(100) DEFAULT NULL COMMENT 'Primary office contact number',
  `email_address` varchar(100) DEFAULT NULL COMMENT 'Primary official email address',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `diocesan_history`
--

CREATE TABLE `diocesan_history` (
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `period_years` varchar(50) DEFAULT NULL COMMENT 'e.g. 1971 - Present',
  `hero_image` varchar(255) DEFAULT NULL COMMENT 'Cover photo file path',
  `body_content` longtext NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `history_milestones`
--

CREATE TABLE `history_milestones` (
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `milestone_year` varchar(20) NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `sort_order` int(10) UNSIGNED NOT NULL DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `vision_mission`
--

CREATE TABLE `vision_mission` (
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `vision_headline` varchar(255) NOT NULL,
  `vision_elaboration` text NOT NULL,
  `mission_headline` varchar(255) NOT NULL,
  `mission_body` text NOT NULL,
  `scripture_quote` varchar(500) NOT NULL,
  `scripture_reference` varchar(100) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `bishop_profile`
--

CREATE TABLE `bishop_profile` (
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `bishop_name` varchar(150) NOT NULL,
  `episcopate_title` varchar(150) NOT NULL DEFAULT 'Diocesan Bishop',
  `ordination_year` varchar(20) DEFAULT NULL COMMENT 'Year of Ordination e.g. 1995',
  `installation_date` varchar(100) NOT NULL COMMENT 'Installation date text e.g. October 15, 2018',
  `office_number` varchar(100) DEFAULT NULL COMMENT 'Bishop Office contact phone number',
  `picture_url` varchar(255) DEFAULT NULL COMMENT 'Bishop portrait photo uploaded by admin',
  `motto` varchar(255) DEFAULT NULL,
  `biography_content` longtext NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `bishop_message`
--

CREATE TABLE `bishop_message` (
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `salutation` varchar(255) NOT NULL DEFAULT 'Dear Friends in Christ,',
  `scripture_quote` varchar(500) NOT NULL,
  `message_body` longtext NOT NULL,
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `bishop_service_milestones`
--

CREATE TABLE `bishop_service_milestones` (
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `service_year` varchar(30) NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `sort_order` int(10) UNSIGNED NOT NULL DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `bishop_succession`
--

CREATE TABLE `bishop_succession` (
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `ordinal_rank` int(10) UNSIGNED NOT NULL COMMENT '1st, 2nd, 3rd Bishop',
  `bishop_name` varchar(150) NOT NULL,
  `picture_url` varchar(255) DEFAULT NULL COMMENT 'Bishop portrait photo uploaded by admin',
  `installation_date` varchar(100) NOT NULL,
  `year_start` int(10) UNSIGNED NOT NULL,
  `year_end` varchar(50) DEFAULT NULL COMMENT 'Year number or Current',
  `is_current` tinyint(1) NOT NULL DEFAULT 0,
  `years_in_service` varchar(50) NOT NULL COMMENT 'Calculated duration e.g. 9 Years',
  `biography` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `churches`
--

CREATE TABLE `churches` (
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `church_name` varchar(255) NOT NULL,
  `category` enum('diocesan cathedral','parish','mission station','preaching station') NOT NULL DEFAULT 'parish',
  `street` varchar(255) DEFAULT NULL,
  `number` varchar(50) DEFAULT NULL,
  `postal_code` varchar(20) DEFAULT NULL,
  `city` varchar(100) NOT NULL,
  `province` varchar(100) NOT NULL,
  `full_address` text DEFAULT NULL,
  `contact_number` varchar(100) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `parish_priest` varchar(150) DEFAULT NULL,
  `picture_url` varchar(255) DEFAULT NULL COMMENT 'Parish photo uploaded by admin',
  `description` text DEFAULT NULL COMMENT 'Brief description & history overview',
  `latitude` decimal(10,8) DEFAULT NULL,
  `longitude` decimal(11,8) DEFAULT NULL,
  `google_maps_embed_url` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `church_worship_schedules`
--

CREATE TABLE `church_worship_schedules` (
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `church_id` int(10) UNSIGNED NOT NULL,
  `day_of_week` enum('Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday') NOT NULL,
  `start_time` time NOT NULL,
  `finish_time` time NOT NULL,
  `service_title` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `fk_worship_schedules_church` (`church_id`),
  CONSTRAINT `fk_worship_schedules_church` FOREIGN KEY (`church_id`) REFERENCES `churches` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `ministries`
--

CREATE TABLE `ministries` (
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `category` enum('organizations','schools','hospitals') NOT NULL DEFAULT 'organizations',
  `tag` varchar(100) NOT NULL COMMENT 'Sub-category or tag e.g. Youth Fellowship',
  `name` varchar(255) NOT NULL COMMENT 'Title of institution or ministry',
  `description` text NOT NULL COMMENT 'Purpose statement / detailed description',
  `address` varchar(255) DEFAULT NULL,
  `phone` varchar(100) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `website_url` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `news_articles`
--

CREATE TABLE `news_articles` (
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `category` varchar(100) NOT NULL DEFAULT 'Diocesan News',
  `publication_date` date NOT NULL,
  `picture_url` varchar(255) DEFAULT NULL COMMENT 'News banner photo uploaded by admin',
  `news_content` longtext NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `events`
--

CREATE TABLE `events` (
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `event_name` varchar(255) NOT NULL,
  `event_date` date NOT NULL,
  `event_end_date` date DEFAULT NULL COMMENT 'Optional end date for multi-day events',
  `start_time_hour` int(10) UNSIGNED NOT NULL COMMENT '01 to 12',
  `start_time_minute` int(10) UNSIGNED NOT NULL COMMENT '00 to 55',
  `start_time_ampm` enum('AM','PM') NOT NULL,
  `end_time_hour` int(10) UNSIGNED NOT NULL COMMENT '01 to 12',
  `end_time_minute` int(10) UNSIGNED NOT NULL COMMENT '00 to 55',
  `end_time_ampm` enum('AM','PM') NOT NULL,
  `start_time_formatted` varchar(50) NOT NULL COMMENT 'e.g. 09:00 AM',
  `end_time_formatted` varchar(50) NOT NULL COMMENT 'e.g. 11:30 AM',
  `venue_location` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `organizer` varchar(150) NOT NULL,
  `category` varchar(100) NOT NULL DEFAULT 'Worship & Liturgy',
  `picture_url` varchar(255) DEFAULT NULL COMMENT 'Event banner photo uploaded by admin',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `photo_albums`
--

CREATE TABLE `photo_albums` (
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `album_title` varchar(255) NOT NULL,
  `category` varchar(100) NOT NULL DEFAULT 'Worship & Liturgy',
  `event_date` date NOT NULL,
  `location` varchar(255) NOT NULL,
  `cover_image_url` varchar(255) NOT NULL COMMENT 'Album cover photo uploaded by admin',
  `photo_count` int(10) UNSIGNED NOT NULL DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `album_photos`
--

CREATE TABLE `album_photos` (
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `album_id` int(10) UNSIGNED NOT NULL,
  `photo_url` varchar(255) NOT NULL COMMENT 'Gallery photo file path',
  `caption` varchar(255) DEFAULT NULL,
  `uploaded_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `fk_album_photos_album` (`album_id`),
  CONSTRAINT `fk_album_photos_album` FOREIGN KEY (`album_id`) REFERENCES `photo_albums` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `constitution_meta`
--

CREATE TABLE `constitution_meta` (
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `latest_revision_info` varchar(255) NOT NULL COMMENT 'e.g. 12th Provincial Synod (October 2024)',
  `original_enactment_year` varchar(100) NOT NULL COMMENT 'e.g. 1990 Provincial Synod',
  `pdf_file_url` varchar(255) DEFAULT NULL,
  `txt_file_url` varchar(255) DEFAULT NULL,
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `constitution_canons`
--

CREATE TABLE `constitution_canons` (
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `document_type` enum('constitution','canon') NOT NULL DEFAULT 'constitution',
  `article_or_title_number` varchar(50) NOT NULL COMMENT 'e.g. Article I or Title II',
  `title` varchar(255) NOT NULL COMMENT 'Heading title',
  `section_number` varchar(50) DEFAULT NULL COMMENT 'e.g. Sec. 1',
  `content` longtext NOT NULL,
  `sort_order` int(10) UNSIGNED NOT NULL DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `catechism_meta`
--

CREATE TABLE `catechism_meta` (
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `source_doc_reference` varchar(255) NOT NULL DEFAULT 'The Book of Common Prayer',
  `structure_overview` varchar(255) NOT NULL DEFAULT '15 Core Teaching Topics',
  `pdf_file_url` varchar(255) DEFAULT NULL,
  `txt_file_url` varchar(255) DEFAULT NULL,
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `catechism_topics`
--

CREATE TABLE `catechism_topics` (
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `topic_code` varchar(50) NOT NULL COMMENT 'e.g. Topic 01',
  `topic_title` varchar(255) NOT NULL COMMENT 'e.g. Human Nature',
  `sort_order` int(10) UNSIGNED NOT NULL DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `catechism_qa`
--

CREATE TABLE `catechism_qa` (
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `topic_id` int(10) UNSIGNED NOT NULL,
  `sequence_code` varchar(20) NOT NULL DEFAULT 'Q1' COMMENT 'e.g. Q1, Q2',
  `question` text NOT NULL,
  `answer` longtext NOT NULL,
  `sort_order` int(10) UNSIGNED NOT NULL DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `fk_catechism_qa_topic` (`topic_id`),
  CONSTRAINT `fk_catechism_qa_topic` FOREIGN KEY (`topic_id`) REFERENCES `catechism_topics` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `catechism_scriptures`
--

CREATE TABLE `catechism_scriptures` (
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `topic_id` int(10) UNSIGNED NOT NULL,
  `citation` varchar(255) NOT NULL COMMENT 'e.g. Gen 1:26-27; Ps. 139:13',
  `explanation` text NOT NULL COMMENT 'Explanation / context note',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `fk_catechism_scriptures_topic` (`topic_id`),
  CONSTRAINT `fk_catechism_scriptures_topic` FOREIGN KEY (`topic_id`) REFERENCES `catechism_topics` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `messages_inquiries`
--

CREATE TABLE `messages_inquiries` (
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `sender_name` varchar(150) NOT NULL,
  `sender_email` varchar(100) NOT NULL,
  `sender_phone` varchar(50) DEFAULT NULL,
  `category` varchar(100) NOT NULL DEFAULT 'General Inquiry',
  `subject` varchar(255) NOT NULL,
  `message_body` longtext NOT NULL,
  `is_unread` tinyint(1) NOT NULL DEFAULT 1,
  `received_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `downloadable_forms`
--

CREATE TABLE `downloadable_forms` (
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `form_title` varchar(255) NOT NULL,
  `category` varchar(100) NOT NULL DEFAULT 'General Administration',
  `description` text DEFAULT NULL,
  `file_url` varchar(255) NOT NULL,
  `file_size` varchar(50) DEFAULT NULL,
  `download_count` int(10) UNSIGNED NOT NULL DEFAULT 0,
  `uploaded_date` date NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `homepage_hero_slides`
--

CREATE TABLE `homepage_hero_slides` (
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  `slide_order` int(10) UNSIGNED NOT NULL COMMENT 'Slide sequence position (1 to 5)',
  `eyebrow` varchar(255) DEFAULT NULL COMMENT 'Top tagline / eyebrow text',
  `title` varchar(255) NOT NULL COMMENT 'Main banner headline',
  `message` text NOT NULL COMMENT 'Subtitle / hero message description',
  `picture_url` varchar(255) DEFAULT NULL COMMENT 'Background image file path',
  `btn_text` varchar(100) DEFAULT NULL COMMENT 'Call to Action button label',
  `btn_link` varchar(255) DEFAULT NULL COMMENT 'Call to Action target URL',
  `is_active` tinyint(1) NOT NULL DEFAULT 1 COMMENT 'Flag: 1 = Active, 0 = Disabled',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
