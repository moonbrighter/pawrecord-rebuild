-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Nov 28, 2026 at 06:46 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

CREATE DATABASE IF NOT EXISTS pawrecord_db;

CREATE TABLE `appointments` (
  `appt_id` int(10) UNSIGNED NOT NULL,
  `reason` enum('wellness_checkup','vaccination','booster','follow_up','spay_or_neuter','injury','illness','behavior_concern','other') NOT NULL DEFAULT 'other',
  `notes` text DEFAULT NULL,
  `requested_at` datetime NOT NULL,
  `scheduled_at` datetime DEFAULT NULL,
  `status` enum('pending','confirmed','checked_in','no_show','completed','declined','cancelled') NOT NULL DEFAULT 'pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `pet_id` int(10) UNSIGNED NOT NULL,
  `vet_id` int(10) UNSIGNED DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `appointments`
--

INSERT INTO `appointments` (`appt_id`, `reason`, `notes`, `requested_at`, `scheduled_at`, `status`, `created_at`, `pet_id`, `vet_id`) VALUES
(1, 'wellness_checkup', NULL, '2026-10-01 10:00:00', '2026-10-10 09:00:00', 'completed', '2026-10-24 09:54:32', 1, 5),
(4, 'illness', NULL, '2026-10-19 09:00:00', '2026-10-20 10:00:00', 'checked_in', '2026-10-24 09:54:32', 4, 6),
(5, 'follow_up', NULL, '2026-10-15 09:00:00', '2026-10-25 10:00:00', 'confirmed', '2026-10-24 09:54:32', 5, 5),
(6, 'spay_or_neuter', NULL, '2026-10-16 11:00:00', '2026-11-02 13:00:00', 'confirmed', '2026-10-24 09:54:32', 6, 6),
(7, 'behavior_concern', 'My dog is uncontrollably horny.', '2026-10-18 10:00:00', '2026-11-05 15:30:00', 'cancelled', '2026-10-24 09:54:32', 7, 5),
(9, 'injury', NULL, '2026-10-20 08:00:00', '2026-10-27 09:00:00', 'confirmed', '2026-10-24 09:54:32', 8, 6),
(10, 'vaccination', NULL, '2026-10-20 09:00:00', '2026-11-20 10:00:00', 'confirmed', '2026-10-24 09:54:32', 9, 5),
(12, 'booster', NULL, '2026-10-10 10:00:00', '2026-10-22 09:30:00', 'cancelled', '2026-10-24 09:54:32', 4, 5);

-- --------------------------------------------------------

--
-- Table structure for table `health_records`
--

CREATE TABLE `health_records` (
  `record_id` int(10) UNSIGNED NOT NULL,
  `client_uuid` char(36) DEFAULT NULL,
  `record_type` enum('vaccination','treatment','checkup') NOT NULL,
  `treatment` varchar(255) NOT NULL,
  `clinical_notes` text DEFAULT NULL,
  `batch_no` varchar(50) DEFAULT NULL,
  `administered_at` datetime NOT NULL,
  `next_booster` date DEFAULT NULL,
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `latitude` decimal(9,6) DEFAULT NULL,
  `longitude` decimal(9,6) DEFAULT NULL,
  `pet_id` int(10) UNSIGNED NOT NULL,
  `user_id` int(10) UNSIGNED NOT NULL,
  `med_id` int(10) UNSIGNED DEFAULT NULL,
  `appt_id` int(10) UNSIGNED DEFAULT NULL
) ;

--
-- Dumping data for table `health_records`
--

INSERT INTO `health_records` (`record_id`, `client_uuid`, `record_type`, `treatment`, `clinical_notes`, `batch_no`, `administered_at`, `next_booster`, `updated_at`, `latitude`, `longitude`, `pet_id`, `user_id`, `med_id`, `appt_id`) VALUES
(1, NULL, 'checkup', 'Annual check-up', 'Annual check-up. Healthy weight, teeth clean.', NULL, '2026-10-10 09:20:00', NULL, '2026-10-24 09:54:32', NULL, NULL, 1, 5, NULL, 1),
(2, NULL, 'vaccination', 'Rabies Vaccine', 'Annual dose. No reaction observed.', 'RB-2025-114', '2025-10-25 10:30:00', '2026-10-25', '2026-10-24 09:54:32', NULL, NULL, 1, 5, 1, NULL),
(3, NULL, 'vaccination', 'DHPP Vaccine', 'Routine dose, tolerated well.', 'DH-2026-044', '2026-03-12 10:00:00', '2027-03-12', '2026-10-24 09:54:32', NULL, NULL, 1, 6, 2, NULL),
(10, NULL, 'checkup', 'General check-up', 'Skin check, no irritation found. Weight stable.', NULL, '2026-08-20 15:00:00', NULL, '2026-10-24 09:54:32', NULL, NULL, 4, 6, NULL, NULL),
(11, NULL, 'vaccination', 'FVRCP Vaccine', 'Annual dose, tolerated well.', 'FV-2026-012', '2026-01-10 10:20:00', '2027-01-10', '2026-10-24 09:54:32', NULL, NULL, 4, 6, 3, NULL),
(12, NULL, 'vaccination', 'Bordetella Vaccine', 'Six-month booster.', 'BD-2026-054', '2026-04-25 11:00:00', '2026-10-22', '2026-10-24 09:54:32', NULL, NULL, 5, 5, 4, NULL),
(13, NULL, 'vaccination', 'DHPP Vaccine', 'Routine dose, no reaction.', 'DH-2026-090', '2026-03-01 09:30:00', '2027-03-01', '2026-10-24 09:54:32', NULL, NULL, 5, 5, 2, NULL),
(14, NULL, 'treatment', 'Fipronil Flea and Tick Spot-On', 'Applied between the shoulder blades.', 'FP-8801', '2026-09-05 10:15:00', NULL, '2026-10-24 09:54:32', NULL, NULL, 5, 6, 6, NULL),
(15, NULL, 'vaccination', 'FVRCP Vaccine', 'Annual dose. Booster due in November.', 'FV-2025-310', '2025-11-08 14:00:00', '2026-11-08', '2026-10-24 09:54:32', NULL, NULL, 6, 6, 3, NULL),
(16, NULL, 'checkup', 'Pre-spay check-up', 'Pre-surgery assessment. Bloodwork requested.', NULL, '2026-10-02 13:40:00', NULL, '2026-10-24 09:54:32', NULL, NULL, 6, 6, NULL, NULL),
(17, NULL, 'vaccination', 'Rabies Vaccine', 'Given at a community vaccination drive.', 'RB-2026-077', '2026-05-18 10:00:00', '2027-05-18', '2026-10-24 09:54:32', 14.599512, 120.984222, 7, 5, 1, NULL),
(18, NULL, 'treatment', 'Praziquantel-Pyrantel Dewormer', 'Given at a community vaccination drive.', 'PP-4411', '2026-05-18 10:10:00', NULL, '2026-10-24 09:54:32', 14.599512, 120.984222, 7, 5, 5, NULL),
(19, NULL, 'treatment', 'Fipronil Flea and Tick Spot-On', 'Monthly flea and tick prevention.', 'FP-8790', '2026-08-14 16:00:00', NULL, '2026-10-24 09:54:32', NULL, NULL, 1, 6, 6, NULL),
(21, NULL, 'treatment', 'Bordetella Vaccine', 'Dose: 1mL', '12313131', '2026-10-25 12:58:00', '2222-12-12', '2026-10-25 04:58:44', NULL, NULL, 1, 5, 4, NULL),
(22, NULL, 'treatment', 'Amoxicillin-Clavulanate', 'Dose: 1mL', '123', '2026-10-25 14:30:00', '2027-12-31', '2026-10-25 06:30:16', NULL, NULL, 1, 5, 7, NULL),
(23, '502f0050-b71a-4d56-8d58-b28136bffff8', 'treatment', 'Amoxicillin-Clavulanate', 'Dose: 1mL. dswasdwa', '123', '2026-10-25 14:31:00', '2027-02-02', '2026-10-25 06:32:18', NULL, NULL, 1, 5, 7, NULL),
(24, 'a45b3d59-5077-4e8c-bc61-3c63584268b3', 'treatment', 'Amoxicillin-Clavulanate', 'Dose: 1mL', '123', '2026-10-25 14:37:00', NULL, '2026-10-25 07:10:29', NULL, NULL, 1, 5, 7, NULL),
(25, 'b60c6c84-9cf6-4bd2-ae29-472e22e73c81', 'vaccination', 'Amoxicillin-Clavulanate', 'Dose: 1mL', '123', '2026-10-25 15:11:00', '2026-10-25', '2026-10-25 07:11:24', NULL, NULL, 1, 5, 7, NULL),
(26, '9ff878bb-38e1-4aab-abef-80c5594a77c5', 'vaccination', 'Amoxicillin-Clavulanate', 'Dose: 1mL', '123', '2026-10-25 15:12:00', '2026-10-27', '2026-10-25 07:12:30', NULL, NULL, 1, 5, 7, NULL),
(27, 'eb2ecfc1-2fa5-4cb1-a3dd-013aae0a6397', 'treatment', 'Amoxicillin-Clavulanate', 'Dose: 1mL. Test', '12313131', '2026-10-27 15:31:00', '2026-11-30', '2026-10-27 07:31:14', NULL, NULL, 10, 5, 7, NULL),
(40, 'e486440f-bb12-4eae-bd60-2138d9d3e6f8', 'vaccination', 'Amoxicillin-Clavulanate', 'Dose: 1mL', NULL, '2026-10-27 20:59:00', NULL, '2026-10-27 12:59:44', NULL, NULL, 10, 5, 7, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `medications`
--

CREATE TABLE `medications` (
  `med_id` int(10) UNSIGNED NOT NULL,
  `medication_name` varchar(100) NOT NULL,
  `category` enum('vaccine','antiparasitic','antibiotic','other') NOT NULL,
  `target_disease` varchar(100) NOT NULL,
  `booster_interval_days` smallint(6) DEFAULT NULL CHECK (`booster_interval_days` > 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `medications`
--

INSERT INTO `medications` (`med_id`, `medication_name`, `category`, `target_disease`, `booster_interval_days`) VALUES
(1, 'Rabies Vaccine', 'vaccine', 'Rabies', 365),
(2, 'DHPP Vaccine', 'vaccine', 'Distemper, Hepatitis, Parvovirus, Parainfluenza', 365),
(3, 'FVRCP Vaccine', 'vaccine', 'Feline Rhinotracheitis, Calicivirus, Panleukopenia', 365),
(4, 'Bordetella Vaccine', 'vaccine', 'Kennel Cough', 180),
(5, 'Praziquantel-Pyrantel Dewormer', 'antiparasitic', 'Intestinal Worms', NULL),
(6, 'Fipronil Flea and Tick Spot-On', 'antiparasitic', 'Fleas and Ticks', NULL),
(7, 'Amoxicillin-Clavulanate', 'antibiotic', 'Bacterial Infections', NULL),
(8, 'Carprofen', 'other', 'Pain and Inflammation', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `notifications`
--

CREATE TABLE `notifications` (
  `notif_id` int(10) UNSIGNED NOT NULL,
  `type` enum('booster_due','appointment_update','new_record','appointment_assigned','appointment_rescheduled','appointment_approved') NOT NULL,
  `message` varchar(500) NOT NULL,
  `is_read` tinyint(1) NOT NULL DEFAULT 0,
  `sent_on` datetime NOT NULL DEFAULT current_timestamp(),
  `user_id` int(10) UNSIGNED NOT NULL,
  `pet_id` int(10) UNSIGNED NOT NULL,
  `record_id` int(10) UNSIGNED DEFAULT NULL,
  `appt_id` int(10) UNSIGNED DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `notifications`
--

INSERT INTO `notifications` (`notif_id`, `type`, `message`, `is_read`, `sent_on`, `user_id`, `pet_id`, `record_id`, `appt_id`) VALUES
(1, 'new_record', 'A new check-up record was added for Tofu.', 0, '2026-08-20 15:30:00', 2, 4, 10, NULL),
(3, 'appointment_update', 'Your appointment for Boodiechik Buttledoo has been completed. Thank you for visiting!', 1, '2026-10-10 10:00:00', 1, 1, NULL, NULL),
(4, 'booster_due', 'Toffee\'s Bordetella booster is due on October 22, 2026. Please book an appointment with your vet.', 0, '2026-10-15 09:00:00', 2, 5, 12, NULL),
(7, 'booster_due', 'Boodiechik Buttledoo\'s Rabies booster is due on October 25, 2026. Please book an appointment with your vet.', 1, '2026-10-18 09:00:00', 1, 1, 2, NULL),
(10, 'booster_due', 'Mingming\'s FVRCP booster is due on November 8, 2026. Please book an appointment with your vet.', 1, '2026-10-19 08:00:00', 3, 6, 15, NULL),
(11, 'booster_due', 'Boodiechik Buttledoo\'s Bordetella Vaccine follow-up is due on December 12, 2222. Please book an appointment with your vet.', 1, '2026-10-25 12:58:44', 1, 1, 21, NULL),
(12, 'booster_due', 'Boodiechik Buttledoo\'s Amoxicillin-Clavulanate follow-up is due on December 31, 2027. Please book an appointment with your vet.', 1, '2026-10-25 14:30:16', 1, 1, 22, NULL),
(13, 'booster_due', 'Boodiechik Buttledoo\'s Amoxicillin-Clavulanate follow-up is due on February 2, 2027. Please book an appointment with your vet.', 1, '2026-10-25 14:32:18', 1, 1, 23, NULL),
(14, 'booster_due', 'Boodiechik Buttledoo\'s Amoxicillin-Clavulanate booster is due on October 25, 2026. Please book an appointment with your vet.', 1, '2026-10-25 15:11:24', 1, 1, 25, NULL),
(15, 'booster_due', 'Boodiechik Buttledoo\'s Amoxicillin-Clavulanate booster is due on October 27, 2026. Please book an appointment with your vet.', 1, '2026-10-25 15:12:30', 1, 1, 26, NULL),
(16, 'booster_due', 'Anime Boy\'s Amoxicillin-Clavulanate follow-up is due on November 30, 2026. Please book an appointment with your vet.', 1, '2026-10-27 15:31:14', 3, 10, 27, NULL),
(41, 'new_record', 'A new health record (Core 5-in-1 Vaccine) was added for Boodiechik Buttledoo.', 0, '2026-10-27 18:54:34', 1, 1, NULL, NULL),
(48, 'new_record', 'A new health record (Core 5-in-1 Vaccine) was added for Boodiechik Buttledoo.', 0, '2026-10-27 18:56:06', 1, 1, NULL, NULL),
(55, 'new_record', 'A new health record (Ear Cleaning & Otic Drops) was added for Boodiechik Buttledoo.', 0, '2026-10-27 18:56:50', 1, 1, NULL, NULL),
(56, 'new_record', 'A new health record (Core 5-in-1 Vaccine) was added for Boodiechik Buttledoo.', 0, '2026-10-27 18:56:50', 1, 1, NULL, NULL),
(61, 'new_record', 'A new health record (Amoxicillin-Clavulanate) was added for Anime Boy.', 0, '2026-10-27 20:59:44', 3, 10, 40, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `pets`
--

CREATE TABLE `pets` (
  `pet_id` int(10) UNSIGNED NOT NULL,
  `name` varchar(50) NOT NULL,
  `species` enum('Dog','Cat','Other') NOT NULL,
  `breed` varchar(60) NOT NULL,
  `sex` enum('male','female') NOT NULL,
  `birth_date` date NOT NULL,
  `qr_code` varchar(20) DEFAULT NULL,
  `picture_path` varchar(255) DEFAULT NULL,
  `owner_id` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `pets`
--

INSERT INTO `pets` (`pet_id`, `name`, `species`, `breed`, `sex`, `birth_date`, `qr_code`, `picture_path`, `owner_id`) VALUES
(1, 'Boodiechik Buttledoo', 'Dog', 'Bull Terrier', 'male', '2021-03-15', 'QR-PET-001', NULL, 1),
(4, 'Tofu', 'Cat', 'Sphynx', 'female', '2023-02-14', 'QR-PET-004', NULL, 2),
(5, 'Toffee', 'Dog', 'Poodle', 'male', '2022-11-05', 'QR-PET-005', NULL, 2),
(6, 'Mingming', 'Cat', 'Domestic Shorthair', 'female', '2021-08-19', 'QR-PET-006', '../uploads/pets/pet_6_3bb4bd546182d30d_1792933570.jpg', 3),
(7, 'Jigganator', 'Cat', 'Domestic Shorthair', 'male', '2020-12-01', 'QR-PET-007', NULL, 3),
(8, 'Rocky', 'Other', 'Alien', 'male', '2019-05-30', 'QR-PET-008', NULL, 4),
(9, 'Oreo', 'Other', 'Goldfish', 'female', '2023-04-12', 'QR-PET-009', NULL, 5),
(10, 'Anime Boy', 'Cat', 'Catsu', 'male', '2004-08-20', 'QR-PET-010', NULL, 3),
(19, 'dasd', 'Dog', '123', 'male', '0013-12-13', 'QR-E5754449E7C1', NULL, 3),
(20, 'lolo', 'Dog', '123', 'male', '0012-12-12', 'QR-723B6CFF1DA8', '../uploads/pets/pet_66212a12ecba5a02_1792938970.jpg', 3),
(21, 'Skibidi Ninja', 'Dog', 'dasdas', 'male', '0013-12-13', 'QR-C8D6E7D9D6D2', NULL, 3),
(26, 'test', 'Other', 'test', 'male', '2005-08-21', 'QR-4BFBF2463B9B', NULL, 3),
(27, 'test', 'Other', 'test', 'male', '0012-12-13', 'QR-4513E3281190', NULL, 3),
(28, 'tes', 'Other', 'test', 'male', '0001-12-13', 'QR-0CEFEFC434CE', NULL, 3),
(29, 'testdada', 'Other', 'dsd', 'male', '0031-12-12', 'QR-17968C530B33', NULL, 3);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `user_id` int(10) UNSIGNED NOT NULL,
  `name` varchar(100) NOT NULL,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('owner','vet','admin') NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`user_id`, `name`, `username`, `password`, `role`) VALUES
(1, 'Maria Santos', 'mariasantos', '1234', 'owner'),
(2, 'Juan Dela Cruz', 'juandelacruz', '1234', 'owner'),
(3, 'Angela Reyes', 'angelareyes', '1234', 'owner'),
(4, 'Carlo Mendoza', 'carlomendoza', '1234', 'owner'),
(5, 'Patricia Lim', 'limpatricia', '1234', 'vet'),
(6, 'Ramon Garcia', 'RamonGarcia', '1234', 'vet'),
(7, 'Administrator', 'admin', '1234', 'admin');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `appointments`
--
ALTER TABLE `appointments`
  ADD PRIMARY KEY (`appt_id`),
  ADD KEY `fk_appointment_pet` (`pet_id`),
  ADD KEY `fk_appointment_user` (`vet_id`);

--
-- Indexes for table `health_records`
--
ALTER TABLE `health_records`
  ADD PRIMARY KEY (`record_id`),
  ADD UNIQUE KEY `uq_health_record_client_uuid` (`client_uuid`),
  ADD KEY `idx_health_record_pet_time` (`pet_id`,`administered_at`),
  ADD KEY `idx_health_record_user` (`user_id`),
  ADD KEY `idx_health_record_med` (`med_id`),
  ADD KEY `idx_health_record_appt` (`appt_id`),
  ADD KEY `idx_health_record_next_due` (`next_booster`);

--
-- Indexes for table `medications`
--
ALTER TABLE `medications`
  ADD PRIMARY KEY (`med_id`),
  ADD UNIQUE KEY `medication_name` (`medication_name`);

--
-- Indexes for table `notifications`
--
ALTER TABLE `notifications`
  ADD PRIMARY KEY (`notif_id`),
  ADD KEY `fk_notification_user` (`user_id`),
  ADD KEY `fk_notification_pet` (`pet_id`),
  ADD KEY `fk_notification_record` (`record_id`),
  ADD KEY `fk_notification_appointment` (`appt_id`);

--
-- Indexes for table `pets`
--
ALTER TABLE `pets`
  ADD PRIMARY KEY (`pet_id`),
  ADD UNIQUE KEY `qr_code` (`qr_code`),
  ADD KEY `fk_pet_owner` (`owner_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`user_id`),
  ADD UNIQUE KEY `username` (`username`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `appointments`
--
ALTER TABLE `appointments`
  MODIFY `appt_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=36;

--
-- AUTO_INCREMENT for table `health_records`
--
ALTER TABLE `health_records`
  MODIFY `record_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `medications`
--
ALTER TABLE `medications`
  MODIFY `med_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `notifications`
--
ALTER TABLE `notifications`
  MODIFY `notif_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=66;

--
-- AUTO_INCREMENT for table `pets`
--
ALTER TABLE `pets`
  MODIFY `pet_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=30;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `user_id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `appointments`
--
ALTER TABLE `appointments`
  ADD CONSTRAINT `fk_appointment_pet` FOREIGN KEY (`pet_id`) REFERENCES `pets` (`pet_id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_appointment_user` FOREIGN KEY (`vet_id`) REFERENCES `users` (`user_id`) ON DELETE SET NULL;

--
-- Constraints for table `health_records`
--
ALTER TABLE `health_records`
  ADD CONSTRAINT `fk_health_record_appt` FOREIGN KEY (`appt_id`) REFERENCES `appointments` (`appt_id`) ON DELETE SET NULL,
  ADD CONSTRAINT `fk_health_record_med` FOREIGN KEY (`med_id`) REFERENCES `medications` (`med_id`),
  ADD CONSTRAINT `fk_health_record_pet` FOREIGN KEY (`pet_id`) REFERENCES `pets` (`pet_id`),
  ADD CONSTRAINT `fk_health_record_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`);

--
-- Constraints for table `notifications`
--
ALTER TABLE `notifications`
  ADD CONSTRAINT `fk_notification_appointment` FOREIGN KEY (`appt_id`) REFERENCES `appointments` (`appt_id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_notification_pet` FOREIGN KEY (`pet_id`) REFERENCES `pets` (`pet_id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_notification_record` FOREIGN KEY (`record_id`) REFERENCES `health_records` (`record_id`) ON DELETE SET NULL,
  ADD CONSTRAINT `fk_notification_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE;

--
-- Constraints for table `pets`
--
ALTER TABLE `pets`
  ADD CONSTRAINT `fk_pet_owner` FOREIGN KEY (`owner_id`) REFERENCES `users` (`user_id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
