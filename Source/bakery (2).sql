-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Mar 24, 2025 at 04:55 AM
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
-- Database: `bakery`
--

-- --------------------------------------------------------

--
-- Table structure for table `tblcontact`
--

CREATE TABLE `tblcontact` (
  `id` int(9) NOT NULL,
  `name` varchar(50) NOT NULL,
  `moNo` varchar(100) NOT NULL,
  `contactMsg` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tblcontact`
--

INSERT INTO `tblcontact` (`id`, `name`, `moNo`, `contactMsg`) VALUES
(1, 'siddhesh sonawane', '7620780042', 'sddsd'),
(2, 'jay', '7777889900', 'siii'),
(3, 'vijay', '7709437085', 'xccc'),
(4, 'siddhesh sonawane', '7620780042', 'xbhc bhdcsgvdshg hscdghyd bvsahdsdgyyh  jasgdshyd  hasdfsaydh  uydgagdj'),
(5, 'Tejas Tanpure', '8999817098', 'Your Food delecious'),
(6, 'Om Sonawane', '7980567420', 'food is very testy'),
(7, 'Fakir Sarode', '9568753845', 'Food quality is good');

-- --------------------------------------------------------

--
-- Table structure for table `tblfeedback`
--

CREATE TABLE `tblfeedback` (
  `id` int(10) NOT NULL,
  `name` varchar(55) NOT NULL,
  `moNo` varchar(11) NOT NULL,
  `feedbackMsg` varchar(255) NOT NULL,
  `rating` int(10) NOT NULL,
  `isDisabled` varchar(10) NOT NULL DEFAULT 'No'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tblfeedback`
--

INSERT INTO `tblfeedback` (`id`, `name`, `moNo`, `feedbackMsg`, `rating`, `isDisabled`) VALUES
(1, 'sai', '7558333717', 'hello', 5, 'No'),
(2, 'sai', '7558333717', 'hello', 5, 'No'),
(3, 'jay', '77778899001', 'jjj', 4, 'No'),
(4, 'pavan ', '7709437085', 'ajj', 3, 'No'),
(5, 'vijay', '7709437085', 'ajjkk', 2, 'No'),
(6, 'siddhesh sonawane', '7620780042', 'sss', 0, 'No'),
(8, 'siddhesh sonawane', '7620780042', 'xcc', 0, 'No'),
(9, 'sai', '0620780042', 'ajjjaggav', 0, 'No'),
(10, 'siddhesh sonawane', '7620780042', 'agdugdwedhbg', 3, 'No'),
(11, 'Akash shirasth', '8999251312', 'Hotel Patilwada is good ', 4, 'No'),
(12, 'om sonawane ', '9822166116', 'sweet', 3, 'No'),
(13, 'tejas tanpure', '7620780042', 'sugar rush we need to keep', 2, 'No'),
(14, 'pranav sarode', '8308696072', 'keep going', 5, 'No'),
(15, 'om sasane', '8787354435', 'rate us', 5, 'No'),
(16, 'ajay', '9293949596', 'patilwada', 3, 'No');

-- --------------------------------------------------------

--
-- Table structure for table `tblforupdate`
--

CREATE TABLE `tblforupdate` (
  `id` int(10) NOT NULL,
  `name` varchar(100) NOT NULL,
  `price` int(100) NOT NULL,
  `type` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tblforupdate`
--

INSERT INTO `tblforupdate` (`id`, `name`, `price`, `type`) VALUES
(1, 'Pooran Chapati', 30, 'Roti');

-- --------------------------------------------------------

--
-- Table structure for table `tblorders`
--

CREATE TABLE `tblorders` (
  `id` int(10) NOT NULL,
  `productName` varchar(100) NOT NULL,
  `productPrice` int(10) NOT NULL,
  `productType` varchar(100) NOT NULL,
  `productPath` varchar(110) NOT NULL,
  `productQuantity` int(10) NOT NULL,
  `tableNo` int(100) NOT NULL,
  `Status` varchar(100) NOT NULL DEFAULT 'Process'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tblorders`
--

INSERT INTO `tblorders` (`id`, `productName`, `productPrice`, `productType`, `productPath`, `productQuantity`, `tableNo`, `Status`) VALUES
(34, 'Paneer Butter Masala', 170, 'Paneer', './Admin/html/php/foodImages/paneerbuttormasala.jpg', 1, 6, 'Process'),
(35, 'Daal Kolhapuri', 120, 'Main Course', './Admin/html/php/foodImages/daalkolhapuri.jpg', 1, 6, 'Process'),
(36, 'Strawbery Shake', 45, 'Dessert', './Admin/html/php/foodImages/Strawberry.jpg', 1, 6, 'Process'),
(37, 'Chapati', 10, 'Roti', './Admin/html/php/foodImages/ro.jpg', 1, 3, 'Completed'),
(38, 'Jwarichi Bhakar', 20, 'Roti', './Admin/html/php/foodImages/jhg.jpg', 1, 3, 'Process'),
(39, 'Shev Bhaji', 90, 'Main Course', './Admin/html/php/foodImages/sev-tamatar-recipe-1_202001361965.jpg', 1, 3, 'Process'),
(40, 'kaju pista', 65, 'Dessert', './Admin/html/php/foodImages/kajupista.jpg', 1, 3, 'Process'),
(41, 'Kesar Illaichi peda', 65, 'Dessert', './Admin/html/php/foodImages/kesarpeda.jpg', 1, 3, 'Process'),
(51, 'Chapati', 10, 'Roti', './Admin/html/php/foodImages/ro.jpg', 30, 3, 'Completed'),
(52, 'Chapati', 10, 'Roti', './Admin/html/php/foodImages/ro.jpg', 3, 3, 'Completed'),
(53, 'Roasted Papad', 20, 'Stater', './admin/html/php/foodImages/roastedpapad.jpg', 2, 6, 'Process'),
(54, 'Mande ', 50, 'Roti', './Admin/html/php/foodImages/nas.jpg', 4, 6, 'Process');

-- --------------------------------------------------------

--
-- Table structure for table `tblproducts`
--

CREATE TABLE `tblproducts` (
  `id` int(100) NOT NULL,
  `name` varchar(200) NOT NULL,
  `price` int(10) NOT NULL,
  `type` varchar(200) NOT NULL,
  `imagepath` varchar(200) NOT NULL,
  `sales` int(100) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tblproducts`
--

INSERT INTO `tblproducts` (`id`, `name`, `price`, `type`, `imagepath`, `sales`) VALUES
(12, 'panner kofta', 200, 'Main Course', 'php/foodImages/paneerkofta.jpg', 200),
(33, 'panner chilli', 100, 'Stater', 'php/foodImages/download.jfif', 600),
(34, 'Shev Bhaji', 90, 'Main Course', 'php/foodImages/sev-tamatar-recipe-1_202001361965.jpg', 180),
(35, 'Shev Tadka', 110, 'Main Course', 'php/foodImages/shevtadka.png', 0),
(36, 'shev tamatar', 100, 'Main Course', 'php/foodImages/shevtamatar.jpg', 0),
(37, 'Paneer Masala', 140, 'Paneer', 'php/foodImages/paneermasala.jpg', 0),
(40, 'Daal Fry', 90, 'Main Course', 'php/foodImages/Daalfry.jpg', 0),
(41, 'Daal Tadka', 110, 'Main Course', 'php/foodImages/daaltadka.jpg', 0),
(42, 'Jeera Daal', 90, 'Main Course', 'php/foodImages/jeeradaal.jpg', 0),
(43, 'Paneer Mutter Masala', 150, 'Paneer', 'php/foodImages/paneermuttormasala.jpg', 300),
(46, 'Daal Kolhapuri', 120, 'Main Course', 'php/foodImages/daalkolhapuri.jpg', 0),
(47, 'Chana Masala', 120, 'Main Course', 'php/foodImages/chanamasala.jpg', 0),
(49, 'Paneer Butter Masala', 170, 'Paneer', 'php/foodImages/paneerbuttormasala.jpg', 0),
(51, 'Daal Palak', 120, 'Main Course', 'php/foodImages/download.jpg', 0),
(52, 'panner chilli Gravy', 200, 'chinese', 'php/foodImages/pannerchilligravy.jfif', 0),
(53, 'Aaloo Matur', 110, 'Main Course', 'php/foodImages/aaloomatur.jpg', 0),
(54, 'Paneer Kolhapuri', 170, 'Paneer', 'php/foodImages/paneerkolhapuri.jpg', 170),
(55, 'Aaloo Palak', 120, 'Main Course', 'php/foodImages/Aalloopalak.jpg', 0),
(57, 'Paneer Palak', 150, 'Paneer', 'php/foodImages/paneerpalak.jpg', 0),
(58, 'Paneer Tikka Masala', 210, 'Paneer', 'php/foodImages/paneertikkamasala.jpg', 0),
(61, 'Gobi Masala', 100, 'Main Course', 'php/foodImages/gobimasala.jpg', 0),
(63, 'Paneer Rajwadi', 260, 'Paneer', 'php/foodImages/paraj.jpg', 0),
(64, 'Aaloo Jeera', 100, 'Main Course', 'php/foodImages/Aaloojeera.jpg', 0),
(65, 'Paneer Kaju Masala', 190, 'Paneer', 'php/foodImages/pankaj.jpg', 0),
(66, 'Bhendi Fry', 120, 'Main Course', 'php/foodImages/bhendifry.jpg', 0),
(68, 'Bhendi Masala', 120, 'Main Course', 'php/foodImages/bhendimasala.jpg', 0),
(69, 'Paneer Pasanda', 350, 'Paneer', 'php/foodImages/panpasda.jpg', 0),
(70, 'Paneer Toofani', 220, 'Paneer', 'php/foodImages/pantufa.jpg', 0),
(72, 'Special Shev Bhaaji(milk)', 120, 'Main Course', 'php/foodImages/Shevbhajimilk.jpg', 0),
(73, 'Paneer angara', 260, 'Paneer', 'php/foodImages/panang.jpg', 520),
(76, 'Baingan Masala', 110, 'Main Course', 'php/foodImages/bainganmasala.jpg', 0),
(78, 'Plain Palak', 100, 'Main Course', 'php/foodImages/plainpalak.jpg', 0),
(79, 'Lasuni Methi', 120, 'Main Course', 'php/foodImages/lasunimethi.jpg', 0),
(80, 'Paneer  charpata', 240, 'Paneer', 'php/foodImages/panchat.jpg', 0),
(81, 'Lasuni Methi Masala ', 130, 'Main Course', 'php/foodImages/lasunimethimasala.jpg', 0),
(82, 'Kadhi', 100, 'Main Course', 'php/foodImages/Kadhi.jpg', 0),
(84, 'Paneer  kadai', 220, 'Paneer', 'php/foodImages/pankha.jpg', 0),
(86, 'Paneer  handi', 300, 'Paneer', 'php/foodImages/panhan.jpg', 0),
(87, 'Veg Maratha', 170, 'Main Course', 'php/foodImages/vegmaratha.jpg', 0),
(89, 'Paneer  Shahi', 260, 'Paneer', 'php/foodImages/panshai.jpg', 0),
(90, 'Tomato Chatni', 100, 'Main Course', 'php/foodImages/tomatochatni.jpg', 0),
(91, 'Paneer  lachedar', 260, 'Paneer', 'php/foodImages/panlac.jpg', 0),
(93, 'Mix Veg', 140, 'Main Course', 'php/foodImages/mixveg.jpg', 0),
(94, 'Veg Kolhapuri', 140, 'Main Course', 'php/foodImages/vegkolhapuri.jpg', 0),
(96, 'Mashrum Masala', 170, 'Main Course', 'php/foodImages/mashroommasala.jpg', 0),
(97, 'Kaju Masala', 180, 'Main Course', 'php/foodImages/kajumasala.jpg', 0),
(98, 'Kaju Kari', 180, 'Main Course', 'php/foodImages/kajukari.jpg', 0),
(99, 'paneer do pyaza', 250, 'Paneer', 'php/foodImages/pandop.jpg', 0),
(100, 'Special Gravy', 90, 'Main Course', 'php/foodImages/specialgravy.jpg', 0),
(101, 'paneer khasta masai', 230, 'Paneer', 'php/foodImages/pank.jpg', 0),
(102, 'Simple Gravy', 70, 'Main Course', 'php/foodImages/simplegravy.jpg', 0),
(103, 'paneer chakori', 280, 'Paneer', 'php/foodImages/panch.jpg', 0),
(104, 'Chinese Bhel', 120, 'chinese', 'php/foodImages/chinesebhel.jpg', 0),
(105, 'paneer bhurji', 200, 'Paneer', 'php/foodImages/panbhu.jpg', 0),
(106, 'Soyabin Masala', 110, 'Main Course', 'php/foodImages/Soyabinmasala.jpg', 0),
(107, 'paneer patiyala', 260, 'Paneer', 'php/foodImages/panp.jpg', 0),
(110, 'Green Peas Masala', 120, 'Main Course', 'php/foodImages/greenpeasmasala.jpg', 0),
(111, 'paneer kofta', 220, 'Paneer', 'php/foodImages/panko.jpg', 0),
(112, 'Baingan Bharta', 120, 'Main Course', 'php/foodImages/bainganbharta.jpg', 0),
(113, 'paneer makhanwala', 240, 'Paneer', 'php/foodImages/pan.jpg', 0),
(115, 'paneer musllam', 280, 'Paneer', 'php/foodImages/panm.jpg', 0),
(116, 'Kadhi Pakoda', 100, 'Main Course', 'php/foodImages/kadhipakoda.jpg', 0),
(117, 'paneer banjara', 250, 'Paneer', 'php/foodImages/panb.jpg', 0),
(118, 'paneer tawa', 230, 'Paneer', 'php/foodImages/pant.jpg', 0),
(119, 'Panner kurkure', 240, 'chinese', 'php/foodImages/Pannerkurkure.jpg', 0),
(120, 'Singapoori Noodles', 120, 'Stater', 'php/foodImages/singapurinoodles.jpg', 240),
(121, 'Paneer Shahajani', 270, 'Paneer', 'php/foodImages/panshaa.jpg', 0),
(122, 'Veg Hakka Noodles', 130, 'Stater', 'php/foodImages/veghakkanoodles.jpg', 260),
(123, 'Panner Chilli Dry', 190, 'chinese', 'php/foodImages/PannerChilliDry.jpg', 0),
(124, 'Veg Shejvan Noodles', 140, 'Stater', 'php/foodImages/shejvannoodles.jpg', 0),
(125, 'Panner Manchurian Dry', 190, 'chinese', 'php/foodImages/PannerManchurianDry.jpg', 0),
(126, 'Paneer Hyderabadi', 240, 'Paneer', 'php/foodImages/panhy.jpg', 0),
(127, 'Tripple Shejvan Noodles', 200, 'Stater', 'php/foodImages/trippleshejvannoodles.jpg', 0),
(128, 'Panner Crispy', 240, 'chinese', 'php/foodImages/pannercrispy.jpg', 0),
(129, 'Hong Kong Noodles', 150, 'Stater', 'php/foodImages/hongkongnoodles.jpg', 0),
(130, 'Panner Sathe', 250, 'chinese', 'php/foodImages/pannersathe.jpg', 0),
(131, 'Roasted Papad', 20, 'Stater', 'php/foodImages/roastedpapad.jpg', 60),
(132, 'Roasted Nagli Papad', 20, 'Stater', 'php/foodImages/roastednaglipapad.jpg', 100),
(133, 'Panner chiess combo', 220, 'chinese', 'php/foodImages/Pannerchiesscombo.jpg', 0),
(134, 'Fried Papad', 20, 'Stater', 'php/foodImages/friedpapad.jpg', 0),
(135, 'Aloo Chilly', 120, 'chinese', 'php/foodImages/AlooChilly.jpg', 0),
(136, 'Masala papad', 50, 'Stater', 'php/foodImages/masalapapad.jpg', 0),
(137, 'Veg Manchurian Dry', 120, 'chinese', 'php/foodImages/VegManchurianDry.jpg', 0),
(138, 'Chees Rumali Khakra', 180, 'Stater', 'php/foodImages/cheesrumalikhakra.jpg', 0),
(139, 'Veg Manchurian Gravy', 130, 'chinese', 'php/foodImages/VegManchuriangravy.jpg', 0),
(140, 'Panner Pakoda', 150, 'Stater', 'php/foodImages/paneerpaKODA.jpg', 0),
(142, 'Aaloo Paratha', 80, 'Stater', 'php/foodImages/aalooparatha.jpg', 0),
(144, 'Paneer Paratha', 120, 'Stater', 'php/foodImages/paneerparatha.jpg', 0),
(145, 'Veg Crispy', 180, 'chinese', 'php/foodImages/VegCrispy.jpg', 0),
(146, 'Mix Pakoda', 100, 'Stater', 'php/foodImages/mixpakoda.jpg', 0),
(147, 'Veg  Spring Roll', 180, 'chinese', 'php/foodImages/vegspringroll.jpg', 0),
(148, 'Manchow Soup', 80, 'Stater', 'php/foodImages/manchowsoup.jpg', 0),
(149, 'Gobi Manchurian', 120, 'chinese', 'php/foodImages/GobiManchurian.jpg', 0),
(150, 'Lemon Coriander', 80, 'Stater', 'php/foodImages/lemoncoriander.jpg', 0),
(151, 'jeera rice', 100, 'Rice', 'php/foodImages/jri.jpg', 0),
(152, 'Veg Raita', 80, 'Stater', 'php/foodImages/vegraita.jpg', 0),
(153, 'Veg Lolipop', 160, 'chinese', 'php/foodImages/VegLolipop.jpg', 0),
(154, 'Plain rice', 70, 'Rice', 'php/foodImages/plr.jpg', 0),
(155, 'Koshimbir', 50, 'Stater', 'php/foodImages/koshimbir.jpg', 0),
(156, 'fried rice', 70, 'Rice', 'php/foodImages/fri.jpg', 0),
(157, 'Bundi Raita', 90, 'Stater', 'php/foodImages/bundiraita.jpg', 0),
(158, 'veg rice', 80, 'Rice', 'php/foodImages/vegr.jpg', 0),
(159, 'Mashrum  Manchurian', 180, 'chinese', 'php/foodImages/MashrumManchurian.jpg', 0),
(160, 'Pithle', 110, 'Main Course', 'php/foodImages/pithle.jpg', 0),
(161, 'Mashrum Chilly Dry', 180, 'chinese', 'php/foodImages/MashrumChillyDry.jpg', 0),
(162, 'aloo rice', 90, 'Rice', 'php/foodImages/alor.jpg', 0),
(163, 'Finger Chips', 85, 'chinese', 'php/foodImages/FingerChips.jpg', 0),
(164, 'tandoor rice', 120, 'Rice', 'php/foodImages/tan.jpg', 0),
(165, 'Baingan rice', 120, 'Rice', 'php/foodImages/benr.jpg', 0),
(166, 'Mashrum  Mutar Masala', 200, 'chinese', 'php/foodImages/Mashrum MutarMasala.jpg', 0),
(167, 'Black Current', 60, 'Dessert', 'php/foodImages/blackcurrent.jpg', 60),
(168, 'Butter rice', 90, 'Rice', 'php/foodImages/bu.jpg', 0),
(169, 'ButterScotch', 60, 'Dessert', 'php/foodImages/butterscotch.jpg', 0),
(170, 'Vanila', 60, 'Dessert', 'php/foodImages/vanila.jpg', 0),
(171, 'Shet Curry Special', 250, 'chinese', 'php/foodImages/ShetCurrySpecial.jpg', 0),
(172, 'Mango', 60, 'Dessert', 'php/foodImages/Mango.jpg', 0),
(173, 'MilkShake', 45, 'Dessert', 'php/foodImages/MilkShake.jpg', 0),
(174, 'Cold Cofee', 45, 'Dessert', 'php/foodImages/coldcofee.jpg', 90),
(175, 'Chapati', 10, 'Roti', 'php/foodImages/ro.jpg', 340),
(176, 'tandoor roti', 15, 'Roti', 'php/foodImages/tanr.jpg', 0),
(177, 'Strawbery Shake', 45, 'Dessert', 'php/foodImages/Strawberry.jpg', 0),
(178, 'butter roti', 20, 'Roti', 'php/foodImages/bur.jpg', 0),
(179, 'maida roti', 15, 'Roti', 'php/foodImages/maidr.jpg', 0),
(180, 'Chocolate Shake', 45, 'Dessert', 'php/foodImages/chocolate.jpg', 0),
(181, 'Pooran Poli', 30, 'Roti', 'php/foodImages/pp.jpg', 0),
(182, 'Gulab Jamun', 50, 'Dessert', 'php/foodImages/gulabjamun.jpg', 0),
(183, 'Rassgulla', 55, 'Dessert', 'php/foodImages/rassgulla.jpg', 0),
(184, 'Bhakari', 20, 'Roti', 'php/foodImages/bhs.jpg', 0),
(185, 'Kaju Katli', 75, 'Dessert', 'php/foodImages/kaju.jpg', 0),
(186, 'Jwarichi Bhakar', 20, 'Roti', 'php/foodImages/jhg.jpg', 20),
(187, 'Rabdi', 60, 'Dessert', 'php/foodImages/rabdi.jpg', 0),
(188, 'Tandalachi Bhakari', 20, 'Roti', 'php/foodImages/tad.jpg', 0),
(189, 'Basundi Rabdi', 75, 'Dessert', 'php/foodImages/basundi.jpg', 0),
(190, 'Naan Roti', 30, 'Roti', 'php/foodImages/nan.jpg', 0),
(191, 'Pastry', 45, 'Dessert', 'php/foodImages/pastrey.jpg', 0),
(192, 'Butter Naan', 30, 'Roti', 'php/foodImages/buna.jpg', 0),
(193, 'Kesar Illaichi peda', 65, 'Dessert', 'php/foodImages/kesarpeda.jpg', 715),
(194, 'Cheese naan', 40, 'Roti', 'php/foodImages/che.jpg', 0),
(195, 'kaju pista', 65, 'Dessert', 'php/foodImages/kajupista.jpg', 65),
(196, 'Mande ', 50, 'Roti', 'php/foodImages/nas.jpg', 200);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `tblcontact`
--
ALTER TABLE `tblcontact`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `tblfeedback`
--
ALTER TABLE `tblfeedback`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `tblforupdate`
--
ALTER TABLE `tblforupdate`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `tblorders`
--
ALTER TABLE `tblorders`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `tblproducts`
--
ALTER TABLE `tblproducts`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `tblcontact`
--
ALTER TABLE `tblcontact`
  MODIFY `id` int(9) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `tblfeedback`
--
ALTER TABLE `tblfeedback`
  MODIFY `id` int(10) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT for table `tblforupdate`
--
ALTER TABLE `tblforupdate`
  MODIFY `id` int(10) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `tblorders`
--
ALTER TABLE `tblorders`
  MODIFY `id` int(10) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=69;

--
-- AUTO_INCREMENT for table `tblproducts`
--
ALTER TABLE `tblproducts`
  MODIFY `id` int(100) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=198;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
