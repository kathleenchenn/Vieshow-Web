-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3307
-- Generation Time: Dec 17, 2025 at 08:24 PM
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
-- Database: `ticket_system`
--

-- --------------------------------------------------------

--
-- Table structure for table `bookings`
--

CREATE TABLE `bookings` (
  `booking_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `schedule_id` int(11) NOT NULL,
  `total_amount` decimal(10,2) NOT NULL,
  `booking_date` timestamp NOT NULL DEFAULT current_timestamp(),
  `status` enum('pending','confirmed','cancelled') DEFAULT 'confirmed'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `booking_foods`
--

CREATE TABLE `booking_foods` (
  `booking_food_id` int(11) NOT NULL,
  `booking_id` int(11) NOT NULL,
  `food_id` int(11) NOT NULL,
  `quantity` int(11) NOT NULL,
  `price` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `booking_tickets`
--

CREATE TABLE `booking_tickets` (
  `booking_ticket_id` int(11) NOT NULL,
  `booking_id` int(11) NOT NULL,
  `ticket_id` int(11) NOT NULL,
  `quantity` int(11) NOT NULL,
  `price` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `cinemas`
--

CREATE TABLE `cinemas` (
  `cinema_id` int(2) NOT NULL COMMENT '影城id',
  `cinema_name` varchar(50) NOT NULL COMMENT '影城名稱',
  `cinema_info` text NOT NULL COMMENT '影城簡介',
  `cinema_city` varchar(50) NOT NULL COMMENT '影城城市',
  `cinema_phone` varchar(20) NOT NULL COMMENT '影城連絡電話',
  `cinema_address` varchar(80) NOT NULL COMMENT '影城地址',
  `cinema_traffic` text NOT NULL COMMENT '影城交通',
  `cinema_img` varchar(150) NOT NULL COMMENT '影城照片',
  `is_active` tinyint(1) NOT NULL COMMENT '是否芿在營運'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `cinemas`
--

INSERT INTO `cinemas` (`cinema_id`, `cinema_name`, `cinema_info`, `cinema_city`, `cinema_phone`, `cinema_address`, `cinema_traffic`, `cinema_img`, `is_active`) VALUES
(1, '台北信義威秀影城', '台北信義威秀影城是全台第一座以「影城」概念興建的影院。\r\n\r\n出自名室內設計師之手的15間影廳院，為全國第一座專門為放映電影而量身打造的建築設計，提供了由現成建築物改裝的傳統電影院無法擁有的舒適視聽空間。\r\n\r\n皆具備超大型廣角弧形銀幕及球場座位排列的座椅，提供威秀影城之觀眾寬敞舒適、無障礙的空間。現影廳數為15座影廳，其中12-16影廳，5座影廳與金馬執行委員會合作，知名設計師方序中與究方社團隊，操刀改造原影城空間，以「電影的魔幻時刻」為設計概念，改造大廳廊道、影廳內裝。\r\n\r\n世界上最棒的影廳之一的4DX影廳，威秀影城2013年獨家引進，打造『台北信義威秀影城』全台首座4DX影廳，帶給您世界級的最新影音感官全體驗效果。\r\n為滿足觀眾視聽至高無上的享受，台北信義威秀影城將持續應用最新科技，為未來影城之設計規劃建立新規範，也為台灣的電影院史上樹立新的里程碑。\r\n\r\n\r\n\r\n※本影城為方便消費者，亦設有無障礙空間。\r\n●輪椅席(共40個席次)：第1、3-11、12廳-各3席，第2、13-16廳-各2席\r\n●無障礙電梯：一樓手扶梯旁\r\n●無障礙坡道：二樓第12廳前\r\n●無障礙停車位：地下停車場二樓\r\n●無障礙廁所\r\n\r\n本據點共15座影廳2,681席座位、40席無障礙座位，內含：\r\n1座4DX影廳 140個座位\r\n\r\n\r\n\r\n\r\n\r\n\r\n本影城提供「AD電影口述影像服務」\r\nAD是英文Audio Description的簡稱，中文的意思是口述影像；口述影像服務則是在不干擾電影的音效/對白下，透過『個人口述影像接受器』，在電影播放中以口語敘述，將視障者無法接收的影像訊息透過言語描述，讓視障者也可以享受電影帶來的樂趣。', '台北', '(02) 8780-5566', '台北市信義區松壽路20號', '－捷運：市政府站3號出口、捷運象山站 1號出口、台北101/世貿站4號出口\r\n－公車︰可搭乘 284, 202, 266, 611, 612, 621, 20 (松壽路口下)\r\n－停車場：\r\n1. A16停車場：汽車50元/半小時(平日上限330元，假日無上限優惠)，機車計次80元\r\n2. A17停車場：汽車50元/半小時(平日上限300元，假日無上限優惠)，機車計次80元', 'vieshow_taipei_Hsin_Yi.jpg', 1),
(2, '台北京站威秀影城', '台北京站威秀影城為威秀影城全台第八家影城，也是正式更名為威秀影城後，第一家全新開幕的影城。\r\n\r\n台北京站威秀影城交通方便，座落於西區最大公共交通轉運樞紐轉運站複合式商場內，成為許多學生年輕客人為主的影院。\r\n經過京站時尚廣場，進入台北京站威秀影城的長型手扶梯後，就是由國內知名設計團隊打造，時尚入口挑高大廳；漫步入內，設計感鏤空天花版，二側步道的廣告燈箱與大廳融合電影主題，能讓影迷瞬間置身電影感濃厚的主題影院。本影城會持續推出各類影迷拍貼等活動，服務粉絲觀眾。\r\n\r\n\r\n※本影城為方便消費者，亦設有無障礙空間。\r\n●輪椅席(共9個席次)：第1-10廳-各有1席\r\n●無障礙電梯：一樓市民大道入口處\r\n●入口指引服務：四樓手扶梯旁\r\n●無障礙廁所：五樓售票處後方2間、六樓販賣處後方2間\r\n\r\n\r\n本據點共9座影廳1,769席座位、9席無障礙座位。', '台北', '(02) 2552-5511', '台北市大同區市民大道一段209號5樓 (Q square京站時尚廣場)', '－捷運/高鐵/台鐵：台北車站站，往中山地下街方向至R1出口，或經台北地下街Y1、Y3、Y5出口，步行約5分鐘即抵\r\n－公車︰可搭乘公車或客運至「臺北車站」站下車', 'vieshow_taipei_Qsquare.jpg', 1);

-- --------------------------------------------------------

--
-- Table structure for table `events`
--

CREATE TABLE `events` (
  `event_id` int(5) NOT NULL COMMENT '活動id',
  `event_title` varchar(100) NOT NULL COMMENT '活動標題',
  `event_place` varchar(255) NOT NULL COMMENT '活動地點',
  `event_info` text NOT NULL COMMENT '活動簡介',
  `event_sdate` date NOT NULL COMMENT '活動開始日',
  `event_edate` date NOT NULL COMMENT '活動結束日',
  `display_order` int(11) NOT NULL COMMENT '允許後台管理顯示順序'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `events`
--

INSERT INTO `events` (`event_id`, `event_title`, `event_place`, `event_info`, `event_sdate`, `event_edate`, `display_order`) VALUES
(1, 'KizunaAI 絆愛 Comeback Concert “Homecoming” - Day2 「new world」│專屬觀影特典', '台北信義威秀影城、台北西門威秀影城、桃園統領威秀影城、台中大魯閣新時代威秀影城、台南大遠百威秀影城、高雄大遠百威秀影城', '凡購票觀賞《KizunaAI 絆愛 Comeback Concert “Homecoming” - Day2 「new world」》即可於入場時領取「Homecoming 雷射紀念票卡乙張」。\r\n注意事項:\r\n(1) 贈品將於觀影當日開放領取，每張票限兌一份，若未領取或遺失恕不補發。\r\n(2) 使用威秀影城官方APP訂票者，請持「原訂票手機」出示APP系統「我的票夾」購票畫面予工作人員確認方可兌換贈品。\r\n(3) 包廳、團劃不適用本活動。\r\n(4) 影城工作人員於必要時得要求客人配合操作手機，或於客人的手機進行相關查驗作業，敬請配合。\r\n(5) 如有退票也需連同贈品一起返還，如有缺漏恕無法退票。如票券、贈品損毀恕無法辦理退票。\r\n(6) 威秀影城保有活動最終解釋權。', '2025-12-10', '2025-12-16', 1),
(2, '《動物方城市2》同歡場 🦊🐰🦥', 'MUVIE CINEMAS 台北松仁', 'Zootopia市民們集合！準備好踏上旅程了嗎🚗\r\n帶上耳朵、尾巴、制服和心愛的周邊，一起同樂觀影～\r\n​\r\n🐍 單人套票$899 內含：\r\n✔ 觀賞《動物方城市2》2D英文版 指定場次電影\r\n✔ 1張 【獨家】美國原版海報 (27 x 40吋，附海報筒)\r\n✔ 1份 【獨家】拍檔特製A3海報組 (2張)\r\n✔ 1份 電影主題文具包\r\n✔ 1份 電影主題聖誕好禮 (好搭檔背包or【獨家】胡蘿蔔造型傘or【獨家】造型聖誕襪；共三項隨機抽出，人人有獎，最高價值$820)\r\n🥕 因贈品豐富，將統一於映後發放，請大家安心觀影 🥕\r\n注意事項:\r\n1. 每人單筆交易限購4張。\r\n2. 此場電影播映之內容與一般場次相同。\r\n3. 特別場票根不適用兌換當週購票特典。\r\n4. 電影場次及活動時間依影城實際公告及現場活動執行狀況為準。\r\n5. 開放售票通路-上映影城臨櫃、威秀影城官方網站、威秀影城官方APP，其他通路均不適用，愛心、敬老僅限現場購買。\r\n6. 僅限以現金、信用卡或儲值金支付至本活動單一票價， 各式免費兌換券與票價優惠皆不適用。\r\n7. 贈品統一於放映結束後發放。逾時恕不補發，逾期或未使用者，恕無法受理退票或退費。圖片僅供參考，以實際實品為主。\r\n8. 此特別場套票所有贈品為「非賣品」，請勿非法轉賣。\r\n9. 「美國原版海報」經長途寄送易有損傷，恕無法進行更換，購買本特別場即代表接受此規範。\r\n10. 贈品因印刷及運送過程等因素，較難達到100%完美狀態，完美主義者請勿購買。\r\n11. 不得跨影城購票或兌換贈品；如需退票，需連同贈品一併辦理退票手續，如贈品毀損恕無法辦理退票。\r\n12. 此場需搭配指定電影及餐點一同購買，恕不單售電影票或餐點，亦不接受更換其他品項。\r\n13. 請遵守MUVIE CINEMAS觀影相關規定及現場公佈之電影分級規範。\r\n14. MUVIE CINEMAS保有活動最終解釋權。', '2025-12-06', '2025-12-06', 1);

-- --------------------------------------------------------

--
-- Table structure for table `exchange_items`
--

CREATE TABLE `exchange_items` (
  `item_id` int(11) NOT NULL,
  `item_name` varchar(100) NOT NULL,
  `point_cost` int(11) NOT NULL,
  `item_stock` int(11) NOT NULL DEFAULT 100
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `exchange_items`
--

INSERT INTO `exchange_items` (`item_id`, `item_name`, `point_cost`, `item_stock`) VALUES
(1, '爆米花兌換券', 50, 98),
(2, '飲料兌換券', 30, 99),
(3, '電影票折價券100元', 100, 47);

-- --------------------------------------------------------

--
-- Table structure for table `food`
--

CREATE TABLE `food` (
  `food_id` int(5) NOT NULL COMMENT '餐點Id',
  `food_name` varchar(50) NOT NULL COMMENT '餐點名稱',
  `food_info` varchar(255) DEFAULT NULL COMMENT '餐點簡介',
  `food_price` decimal(10,0) NOT NULL COMMENT '餐點價格',
  `food_img` varchar(150) NOT NULL COMMENT '餐點照片',
  `is_available` tinyint(1) NOT NULL COMMENT '是否供應'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `food`
--

INSERT INTO `food` (`food_id`, `food_name`, `food_info`, `food_price`, `food_img`, `is_available`) VALUES
(1, '【動物方城市2 】電影套餐A', '1個動物方城市II中爆米花+2杯動物方城市II大杯飲料+1個動物方城市II手機支架(11/12起開放領取)。', 459, 'zootopia_meal.jpg', 1),
(2, '【魔法壞女巫 II】電影套餐', '1杯魔法壞女巫II中杯飲料+1個魔法壞女巫II造型爆米花桶(含中爆米花)+1張魔法壞女巫II A3原版海報 (11/19起開放領取)。', 599, 'wicked_meal.jpg', 1),
(3, '大爆米花', NULL, 145, 'popcorn_large.jpg', 1),
(4, '中爆米花', NULL, 136, 'popcorn_medium.jpg', 1);

-- --------------------------------------------------------

--
-- Table structure for table `member_balance`
--

CREATE TABLE `member_balance` (
  `member_id` int(11) NOT NULL,
  `balance` decimal(10,2) NOT NULL DEFAULT 0.00,
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `member_balance`
--

INSERT INTO `member_balance` (`member_id`, `balance`, `updated_at`) VALUES
(1, 4821.00, '2025-12-17 19:21:41');

-- --------------------------------------------------------

--
-- Table structure for table `movies`
--

CREATE TABLE `movies` (
  `movie_id` int(5) NOT NULL COMMENT '電影id',
  `movie_name` varchar(35) NOT NULL COMMENT '電影名稱',
  `movie_info` text NOT NULL COMMENT '電影簡介',
  `movie_type` varchar(50) NOT NULL COMMENT '電影類型',
  `grade_id` int(2) NOT NULL COMMENT '電影分級',
  `director` varchar(50) NOT NULL COMMENT '導演',
  `actor` varchar(255) NOT NULL COMMENT '演員',
  `movie_time` int(11) NOT NULL COMMENT '電影片長',
  `movie_img` varchar(150) NOT NULL COMMENT '電影海報',
  `movie_start` date NOT NULL COMMENT '電影上映日',
  `is_showing` tinyint(1) NOT NULL COMMENT '熱映中/即將上映'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `movies`
--

INSERT INTO `movies` (`movie_id`, `movie_name`, `movie_info`, `movie_type`, `grade_id`, `director`, `actor`, `movie_time`, `movie_img`, `movie_start`, `is_showing`) VALUES
(1, '動物方城市2', '本片為迪士尼動畫工作室第64部動畫長片作品，由奧斯卡得獎導演傑瑞布希許與拜倫霍華德執導。\r\n\r\n在《動物方城市2》中，警官哈茱蒂和胡尼克將再次合體，追查一名潛入動物方城市、並將其鬧得天翻地覆的神秘爬行動物。為了破案，茱蒂和尼克必須潛入城市中從未有動物踏足的新區域，他們看似堅不可摧的關係也將面臨前所未有的考驗。全新角色逃犯蛇蓋瑞（Gary）也在影片中亮相，蓋瑞由關繼威配音。\r\n\r\n《動物方城市2》將帶來更多有趣的新角色，除了毒蛇蓋瑞（由關繼威配音）外，還有河狸妮寶以及短尾矮袋鼠諮商師絨絨博士，同時第一集深受觀眾喜愛的角色也全數回歸。導演同時也是迪士尼動畫創意總監傑瑞布希表示：「能夠再次與第一集的優秀演員團隊合作是一大樂事，而新加入的卡司也為本片注入了無限活力。我迫不及待想讓觀眾看到這場全新冒險中我們準備的驚喜！」\r\n\r\n【全台預售情報】\r\n\r\n●電影場次預售開放時間：11/12 (三)中午12:00過後開放11/26(三)~12/01(一)之部分場次預售\r\n■預售相關詳情與場次時間，以影城現場告示為準。\r\n\r\n\r\n●預購粉絲好康禮\r\n凡預購《動物方城市2》＂指定版本電影票＂，即可獲得對應版本贈品。\r\n▲2D版本：１張電影票兌換「紅蘿蔔造型筆」 (全台2,700個　*除IMAX/4DX版本外贈送)\r\n▲IMAX/4DX版本：２張電影票兌換「哈茱蒂/胡尼克耳朵頭飾」 (兩款隨機贈送、全台3,300個)\r\n\r\n※注意事項\r\n■預購完成後，無論場次先後，即可憑電影票至原購票影城櫃台領取贈品(不得跨影城領取)，數量有限，送完為止，先領先贏。\r\n■如有退票，需連同贈品一併辦理退票手續，如贈品毀損恕無法辦理退票。\r\n■團劃、包廳、免費票種(包含忠誠禮、兌點票)均不適用以上活動。\r\n■使用威秀影城官方APP訂票者，請至影城服務櫃台，持「原訂票手機」出示APP系統「我的票夾」購票畫面予工作人員確認方可兌換贈品。贈品領取後如需退票，須持原贈品至原購票影城辦理退款，恕無法辦理線上退票。威秀影城工作人員於必要時，得要求您配合操作手機，或於您的手機進行相關查驗作業，敬請配合。\r\n\r\n\r\n●市民電影套票：凡購買《動物方城市 2》任一版本電影票全票１張，即可享加價購NT$２４９『哈茱蒂/胡尼克 #造型絨毛杯套』套餐\r\n※注意事項：加價購組合無法單購，須搭配電影票\"全票\"購買，總售價依各影城票價而定。\r\n\r\n\r\n■以上活動威秀影城/MUVIE CINEMAS保有活動最終解釋權', '動畫、喜劇', 0, '傑瑞布希', '傑森貝特曼、Fortune Feimster、珍妮佛古德溫、關繼威', 108, 'zootopia.jpg', '2025-11-26', 1),
(2, '魔法壞女巫：第二部', '而如今，無論我們的故事將如何結束，我知道因為妳是我的朋友，妳已經改寫了我的故事…\r\n\r\n去年風靡全球的現象級電影，以及影史最成功的百老匯音樂劇改編電影，即將在續集【魔法壞女巫：第二部】中迎來震撼人心及感人肺腑的史詩般精彩結局。\r\n\r\n--全台預售情報--\r\n\r\n●電影場次預售開放時間：11/07 (五)中午12:00過後開放11/19(三)-11/24(一)之部分場次預售。\r\n\r\n●預購粉絲好康活動\r\n11/07(五)起購買《魔法壞女巫：第二部》電影票乙張即可領取「主視覺A3海報」乙張，數量有限，送完為止。\r\n\r\n\r\n注意事項\r\n■預購完成後，無論場次先後，即可憑電影票至購票影城櫃台領取贈品(不得跨影城領取)，數量有限，送完為止，先領先贏。\r\n■如有退票，需連同贈品一併辦理退票手續，如贈品毀損恕無法辦理退票。\r\n■團劃、包廳、免費票種(包含忠誠禮、兌點票)均不適用以上活動。\r\n■使用威秀影城官方APP訂票者，請至影城服務櫃台，持「原訂票手機」出示APP系統「我的票夾」購票畫面予工作人員確認方可兌換贈品。贈品領取後如需退票，須持原贈品至原購票影城辦理退款，恕無法辦理線上退票。※威秀影城工作人員於必要時，得要求您配合操作手機，或於您的手機進行相關查驗作業，敬請配合。\r\n■預售相關詳情與場次時間，以影城現場告示為準。\r\n■威秀影城/MUVIE CINEMAS保有活動最終解釋權。', '奇幻/科幻、劇情', 0, '朱浩偉', '辛西婭艾利沃、亞莉安娜、喬納森貝利、伊森斯萊特、楊伯文、瑪麗莎博德、楊紫瓊、傑夫高布倫', 137, 'wicked.jpg', '2025-11-19', 1),
(3, '出神入化 3 (NOW YOU SEE ME 3)', '《出神入化》續集電影，《屍樂園》魯賓弗來舍執導，首集人馬強勢歸隊，包括傑西艾森柏格、伍迪哈里遜、戴夫法蘭科以及此次重新回歸的艾拉費雪，元組四人完整合體「四騎士」重振天團威名。以及蘿莎蒙派克與摩根費里曼共同主演。\r\n\r\n\r\n這次他們將成為鑽石大盜，對決邪惡勢力，嗆聲「要阻止惡魔，不是斬斷它的雙手，而是扒走它的錢包」。\r\n\r\n影片更網羅了新生代實力派新星亞莉安娜葛林布拉特、多明尼克塞薩、賈斯提斯史密斯等人加入神偷行列，隨著老將與新血的碰撞，勢將掀起前所未見的魔術戲法，而系列靈魂人物摩根費里曼也確定現身，他將領導著全新的騎士團，對抗這次重磅加盟的影后羅莎蒙派克所飾演的犯罪集團首腦。\r\n\r\n-龍祥電影', '冒險、犯罪、劇情', 6, '魯賓弗來舍', '賽斯葛雷恩史密斯、麥可雷斯理、雷特瑞斯、Edward Ricourt、Eric Warren Singer、保羅韋尼克、摩根費里曼', 112, 'now_you_see_me3.jpg', '2025-11-14', 1),
(4, '奇蹟鳳仙花', '孤獨的牢房裡，垂暮的老囚虛弱地等待死亡降臨。「真是可悲的一生啊！」臨終之際，一株鳳仙花竟開口說話，喚醒了他深埋心底的過往。一切始於1986年夏天，小屋後院盛開著一片鳳仙花。他曾是叱吒風雲的黑幫人物，也曾與摯愛共築片刻美好，卻步步走上歧路，徒留來不及說出口的悔恨與遺憾。幸福如花火般閃現，短暫而燦爛。他是否能在生命的最後一刻，翻轉命運的棋局？花，是否還能再次綻放？\r\n\r\n《奇巧計程車》黃金組合導演木下麥與編劇此元和津也再度攜手，《酷愛電影的龐波小姐》CLAP工作室操刀動畫製作，導演身兼角色設計，打造全新原創故事。實力派演員小林薰、滿島光獻聲出演，展現孤獨靈魂的老派浪漫，溫潤細膩的筆觸描繪今昔交錯的時空，透過一人一花的對話，譜寫出一段關於愛與救贖的動人旅程。\r\n\r\n-羚邦亞洲', '動畫、劇情', 6, '木下麥', '(配音)小林薰、戶塚純貴、滿島光、宮崎美子、瀧正則', 90, 'the_last_blossom.jpg', '2025-12-05', 0);

-- --------------------------------------------------------

--
-- Table structure for table `reviews`
--

CREATE TABLE `reviews` (
  `review_id` int(11) NOT NULL,
  `movie_id` int(11) NOT NULL,
  `id` int(11) NOT NULL,
  `rating` int(11) NOT NULL CHECK (`rating` >= 1 and `rating` <= 5),
  `review_content` text NOT NULL,
  `like_count` int(11) NOT NULL DEFAULT 0,
  `create_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `reviews`
--

INSERT INTO `reviews` (`review_id`, `movie_id`, `id`, `rating`, `review_content`, `like_count`, `create_at`) VALUES
(1, 1, 8, 5, 'tes', 0, '2025-12-12 12:54:43'),
(2, 1, 8, 5, 'very goof', 0, '2025-12-12 12:54:58');

-- --------------------------------------------------------

--
-- Table structure for table `review_likes`
--

CREATE TABLE `review_likes` (
  `like_id` int(11) NOT NULL,
  `review_id` int(11) NOT NULL,
  `id` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `schedules`
--

CREATE TABLE `schedules` (
  `schedule_id` int(11) NOT NULL,
  `movie_id` int(11) NOT NULL,
  `cinema_id` int(11) NOT NULL,
  `theater_id` int(11) NOT NULL,
  `show_date` date NOT NULL,
  `show_time` time NOT NULL,
  `available_seats` int(11) NOT NULL DEFAULT 150,
  `price` decimal(10,2) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `schedules`
--

INSERT INTO `schedules` (`schedule_id`, `movie_id`, `cinema_id`, `theater_id`, `show_date`, `show_time`, `available_seats`, `price`, `created_at`) VALUES
(15, 1, 1, 1, '2025-12-20', '10:30:00', 300, 320.00, '2025-12-17 16:31:39'),
(16, 1, 1, 1, '2025-12-20', '14:00:00', 300, 320.00, '2025-12-17 16:31:39'),
(17, 1, 2, 3, '2025-12-20', '19:00:00', 450, 380.00, '2025-12-17 16:31:39');

-- --------------------------------------------------------

--
-- Table structure for table `seats`
--

CREATE TABLE `seats` (
  `seat_id` int(11) NOT NULL,
  `theater_id` int(11) NOT NULL,
  `row_label` varchar(5) NOT NULL,
  `col_number` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `seats`
--

INSERT INTO `seats` (`seat_id`, `theater_id`, `row_label`, `col_number`) VALUES
(2, 3, 'A', 1),
(3, 3, 'A', 1),
(4, 3, 'A', 1),
(5, 3, 'A', 1),
(6, 3, 'A', 1),
(7, 3, 'A', 1),
(8, 3, 'A', 1),
(9, 3, 'A', 2),
(10, 3, 'A', 2),
(11, 3, 'A', 2),
(12, 3, 'A', 2),
(13, 3, 'A', 2),
(14, 3, 'A', 2),
(15, 3, 'A', 2),
(16, 3, 'A', 3),
(17, 3, 'A', 3),
(18, 3, 'A', 3),
(19, 3, 'A', 3),
(20, 3, 'A', 3),
(21, 3, 'A', 3),
(22, 3, 'A', 3),
(23, 3, 'A', 4),
(24, 3, 'A', 4),
(25, 3, 'A', 4),
(26, 3, 'A', 4),
(27, 25, 'A', 4),
(28, 26, 'A', 4),
(29, 27, 'A', 4),
(30, 21, 'A', 5),
(31, 22, 'A', 5),
(32, 23, 'A', 5),
(33, 24, 'A', 5),
(34, 25, 'A', 5),
(35, 26, 'A', 5),
(36, 27, 'A', 5),
(37, 21, 'A', 6),
(38, 22, 'A', 6),
(39, 23, 'A', 6),
(40, 24, 'A', 6),
(41, 25, 'A', 6),
(42, 26, 'A', 6),
(43, 27, 'A', 6),
(44, 21, 'A', 7),
(45, 22, 'A', 7),
(46, 23, 'A', 7),
(47, 24, 'A', 7),
(48, 25, 'A', 7),
(49, 26, 'A', 7),
(50, 27, 'A', 7),
(51, 21, 'A', 8),
(52, 22, 'A', 8),
(53, 23, 'A', 8),
(54, 24, 'A', 8),
(55, 25, 'A', 8),
(56, 26, 'A', 8),
(57, 27, 'A', 8),
(58, 21, 'A', 9),
(59, 22, 'A', 9),
(60, 23, 'A', 9),
(61, 24, 'A', 9),
(62, 25, 'A', 9),
(63, 26, 'A', 9),
(64, 27, 'A', 9),
(65, 21, 'A', 10),
(66, 22, 'A', 10),
(67, 23, 'A', 10),
(68, 24, 'A', 10),
(69, 25, 'A', 10),
(70, 26, 'A', 10),
(71, 27, 'A', 10),
(72, 21, 'B', 1),
(73, 22, 'B', 1),
(74, 23, 'B', 1),
(75, 24, 'B', 1),
(76, 25, 'B', 1),
(77, 26, 'B', 1),
(78, 27, 'B', 1),
(79, 21, 'B', 2),
(80, 22, 'B', 2),
(81, 23, 'B', 2),
(82, 24, 'B', 2),
(83, 25, 'B', 2),
(84, 26, 'B', 2),
(85, 27, 'B', 2),
(86, 21, 'B', 3),
(87, 22, 'B', 3),
(88, 23, 'B', 3),
(89, 24, 'B', 3),
(90, 25, 'B', 3),
(91, 26, 'B', 3),
(92, 27, 'B', 3),
(93, 21, 'B', 4),
(94, 22, 'B', 4),
(95, 23, 'B', 4),
(96, 24, 'B', 4),
(97, 25, 'B', 4),
(98, 26, 'B', 4),
(99, 27, 'B', 4),
(100, 21, 'B', 5),
(101, 22, 'B', 5),
(102, 23, 'B', 5),
(103, 24, 'B', 5),
(104, 25, 'B', 5),
(105, 26, 'B', 5),
(106, 27, 'B', 5),
(107, 21, 'B', 6),
(108, 22, 'B', 6),
(109, 23, 'B', 6),
(110, 24, 'B', 6),
(111, 25, 'B', 6),
(112, 26, 'B', 6),
(113, 27, 'B', 6),
(114, 21, 'B', 7),
(115, 22, 'B', 7),
(116, 23, 'B', 7),
(117, 24, 'B', 7),
(118, 25, 'B', 7),
(119, 26, 'B', 7),
(120, 27, 'B', 7),
(121, 21, 'B', 8),
(122, 22, 'B', 8),
(123, 23, 'B', 8),
(124, 24, 'B', 8),
(125, 25, 'B', 8),
(126, 26, 'B', 8),
(127, 27, 'B', 8),
(128, 21, 'B', 9),
(129, 22, 'B', 9),
(130, 23, 'B', 9),
(131, 24, 'B', 9),
(132, 25, 'B', 9),
(133, 26, 'B', 9),
(134, 27, 'B', 9),
(135, 21, 'B', 10),
(136, 22, 'B', 10),
(137, 23, 'B', 10),
(138, 24, 'B', 10),
(139, 25, 'B', 10),
(140, 26, 'B', 10),
(141, 27, 'B', 10),
(142, 21, 'C', 1),
(143, 22, 'C', 1),
(144, 23, 'C', 1),
(145, 24, 'C', 1),
(146, 25, 'C', 1),
(147, 26, 'C', 1),
(148, 27, 'C', 1),
(149, 21, 'C', 2),
(150, 22, 'C', 2),
(151, 23, 'C', 2),
(152, 24, 'C', 2),
(153, 25, 'C', 2),
(154, 26, 'C', 2),
(155, 27, 'C', 2),
(156, 21, 'C', 3),
(157, 22, 'C', 3),
(158, 23, 'C', 3),
(159, 24, 'C', 3),
(160, 25, 'C', 3),
(161, 26, 'C', 3),
(162, 27, 'C', 3),
(163, 21, 'C', 4),
(164, 22, 'C', 4),
(165, 23, 'C', 4),
(166, 24, 'C', 4),
(167, 25, 'C', 4),
(168, 26, 'C', 4),
(169, 27, 'C', 4),
(170, 21, 'C', 5),
(171, 22, 'C', 5),
(172, 23, 'C', 5),
(173, 24, 'C', 5),
(174, 25, 'C', 5),
(175, 26, 'C', 5),
(176, 27, 'C', 5),
(177, 21, 'C', 6),
(178, 22, 'C', 6),
(179, 23, 'C', 6),
(180, 24, 'C', 6),
(181, 25, 'C', 6),
(182, 26, 'C', 6),
(183, 27, 'C', 6),
(184, 21, 'C', 7),
(185, 22, 'C', 7),
(186, 23, 'C', 7),
(187, 24, 'C', 7),
(188, 25, 'C', 7),
(189, 26, 'C', 7),
(190, 27, 'C', 7),
(191, 21, 'C', 8),
(192, 22, 'C', 8),
(193, 23, 'C', 8),
(194, 24, 'C', 8),
(195, 25, 'C', 8),
(196, 26, 'C', 8),
(197, 27, 'C', 8),
(198, 21, 'C', 9),
(199, 22, 'C', 9),
(200, 23, 'C', 9),
(201, 24, 'C', 9),
(202, 25, 'C', 9),
(203, 26, 'C', 9),
(204, 27, 'C', 9),
(205, 21, 'C', 10),
(206, 22, 'C', 10),
(207, 23, 'C', 10),
(208, 24, 'C', 10),
(209, 25, 'C', 10),
(210, 26, 'C', 10),
(211, 27, 'C', 10),
(212, 21, 'D', 1),
(213, 22, 'D', 1),
(214, 23, 'D', 1),
(215, 24, 'D', 1),
(216, 25, 'D', 1),
(217, 26, 'D', 1),
(218, 27, 'D', 1),
(219, 21, 'D', 2),
(220, 22, 'D', 2),
(221, 23, 'D', 2),
(222, 24, 'D', 2),
(223, 25, 'D', 2),
(224, 26, 'D', 2),
(225, 27, 'D', 2),
(226, 21, 'D', 3),
(227, 22, 'D', 3),
(228, 23, 'D', 3),
(229, 24, 'D', 3),
(230, 25, 'D', 3),
(231, 26, 'D', 3),
(232, 27, 'D', 3),
(233, 21, 'D', 4),
(234, 22, 'D', 4),
(235, 23, 'D', 4),
(236, 24, 'D', 4),
(237, 25, 'D', 4),
(238, 26, 'D', 4),
(239, 27, 'D', 4),
(240, 21, 'D', 5),
(241, 22, 'D', 5),
(242, 23, 'D', 5),
(243, 24, 'D', 5),
(244, 25, 'D', 5),
(245, 26, 'D', 5),
(246, 27, 'D', 5),
(247, 21, 'D', 6),
(248, 22, 'D', 6),
(249, 23, 'D', 6),
(250, 24, 'D', 6),
(251, 25, 'D', 6),
(252, 26, 'D', 6),
(253, 27, 'D', 6),
(254, 21, 'D', 7),
(255, 22, 'D', 7),
(256, 23, 'D', 7),
(257, 24, 'D', 7),
(258, 25, 'D', 7),
(259, 26, 'D', 7),
(260, 27, 'D', 7),
(261, 21, 'D', 8),
(262, 22, 'D', 8),
(263, 23, 'D', 8),
(264, 24, 'D', 8),
(265, 25, 'D', 8),
(266, 26, 'D', 8),
(267, 27, 'D', 8),
(268, 21, 'D', 9),
(269, 22, 'D', 9),
(270, 23, 'D', 9),
(271, 24, 'D', 9),
(272, 25, 'D', 9),
(273, 26, 'D', 9),
(274, 27, 'D', 9),
(275, 21, 'D', 10),
(276, 22, 'D', 10),
(277, 23, 'D', 10),
(278, 24, 'D', 10),
(279, 25, 'D', 10),
(280, 26, 'D', 10),
(281, 27, 'D', 10),
(282, 21, 'E', 1),
(283, 22, 'E', 1),
(284, 23, 'E', 1),
(285, 24, 'E', 1),
(286, 25, 'E', 1),
(287, 26, 'E', 1),
(288, 27, 'E', 1),
(289, 21, 'E', 2),
(290, 22, 'E', 2),
(291, 23, 'E', 2),
(292, 24, 'E', 2),
(293, 25, 'E', 2),
(294, 26, 'E', 2),
(295, 27, 'E', 2),
(296, 21, 'E', 3),
(297, 22, 'E', 3),
(298, 23, 'E', 3),
(299, 24, 'E', 3),
(300, 25, 'E', 3),
(301, 26, 'E', 3),
(302, 27, 'E', 3),
(303, 21, 'E', 4),
(304, 22, 'E', 4),
(305, 23, 'E', 4),
(306, 24, 'E', 4),
(307, 25, 'E', 4),
(308, 26, 'E', 4),
(309, 27, 'E', 4),
(310, 21, 'E', 5),
(311, 22, 'E', 5),
(312, 23, 'E', 5),
(313, 24, 'E', 5),
(314, 25, 'E', 5),
(315, 26, 'E', 5),
(316, 27, 'E', 5),
(317, 21, 'E', 6),
(318, 22, 'E', 6),
(319, 23, 'E', 6),
(320, 24, 'E', 6),
(321, 25, 'E', 6),
(322, 26, 'E', 6),
(323, 27, 'E', 6),
(324, 21, 'E', 7),
(325, 22, 'E', 7),
(326, 23, 'E', 7),
(327, 24, 'E', 7),
(328, 25, 'E', 7),
(329, 26, 'E', 7),
(330, 27, 'E', 7),
(331, 21, 'E', 8),
(332, 22, 'E', 8),
(333, 23, 'E', 8),
(334, 24, 'E', 8),
(335, 25, 'E', 8),
(336, 26, 'E', 8),
(337, 27, 'E', 8),
(338, 21, 'E', 9),
(339, 22, 'E', 9),
(340, 23, 'E', 9),
(341, 24, 'E', 9),
(342, 25, 'E', 9),
(343, 26, 'E', 9),
(344, 27, 'E', 9),
(345, 21, 'E', 10),
(346, 22, 'E', 10),
(347, 23, 'E', 10),
(348, 24, 'E', 10),
(349, 25, 'E', 10),
(350, 26, 'E', 10),
(351, 27, 'E', 10),
(352, 21, 'F', 1),
(353, 22, 'F', 1),
(354, 23, 'F', 1),
(355, 24, 'F', 1),
(356, 25, 'F', 1),
(357, 26, 'F', 1),
(358, 27, 'F', 1),
(359, 21, 'F', 2),
(360, 22, 'F', 2),
(361, 23, 'F', 2),
(362, 24, 'F', 2),
(363, 25, 'F', 2),
(364, 26, 'F', 2),
(365, 27, 'F', 2),
(366, 21, 'F', 3),
(367, 22, 'F', 3),
(368, 23, 'F', 3),
(369, 24, 'F', 3),
(370, 25, 'F', 3),
(371, 26, 'F', 3),
(372, 27, 'F', 3),
(373, 21, 'F', 4),
(374, 22, 'F', 4),
(375, 23, 'F', 4),
(376, 24, 'F', 4),
(377, 25, 'F', 4),
(378, 26, 'F', 4),
(379, 27, 'F', 4),
(380, 21, 'F', 5),
(381, 22, 'F', 5),
(382, 23, 'F', 5),
(383, 24, 'F', 5),
(384, 25, 'F', 5),
(385, 26, 'F', 5),
(386, 27, 'F', 5),
(387, 21, 'F', 6),
(388, 22, 'F', 6),
(389, 23, 'F', 6),
(390, 24, 'F', 6),
(391, 25, 'F', 6),
(392, 26, 'F', 6),
(393, 27, 'F', 6),
(394, 21, 'F', 7),
(395, 22, 'F', 7),
(396, 23, 'F', 7),
(397, 24, 'F', 7),
(398, 25, 'F', 7),
(399, 26, 'F', 7),
(400, 27, 'F', 7),
(401, 21, 'F', 8),
(402, 22, 'F', 8),
(403, 23, 'F', 8),
(404, 24, 'F', 8),
(405, 25, 'F', 8),
(406, 26, 'F', 8),
(407, 27, 'F', 8),
(408, 21, 'F', 9),
(409, 22, 'F', 9),
(410, 23, 'F', 9),
(411, 24, 'F', 9),
(412, 25, 'F', 9),
(413, 26, 'F', 9),
(414, 27, 'F', 9),
(415, 21, 'F', 10),
(416, 22, 'F', 10),
(417, 23, 'F', 10),
(418, 24, 'F', 10),
(419, 25, 'F', 10),
(420, 26, 'F', 10),
(421, 27, 'F', 10),
(422, 21, 'G', 1),
(423, 22, 'G', 1),
(424, 23, 'G', 1),
(425, 24, 'G', 1),
(426, 25, 'G', 1),
(427, 26, 'G', 1),
(428, 27, 'G', 1),
(429, 21, 'G', 2),
(430, 22, 'G', 2),
(431, 23, 'G', 2),
(432, 24, 'G', 2),
(433, 25, 'G', 2),
(434, 26, 'G', 2),
(435, 27, 'G', 2),
(436, 21, 'G', 3),
(437, 22, 'G', 3),
(438, 23, 'G', 3),
(439, 24, 'G', 3),
(440, 25, 'G', 3),
(441, 26, 'G', 3),
(442, 27, 'G', 3),
(443, 21, 'G', 4),
(444, 22, 'G', 4),
(445, 23, 'G', 4),
(446, 24, 'G', 4),
(447, 25, 'G', 4),
(448, 26, 'G', 4),
(449, 27, 'G', 4),
(450, 21, 'G', 5),
(451, 22, 'G', 5),
(452, 23, 'G', 5),
(453, 24, 'G', 5),
(454, 25, 'G', 5),
(455, 26, 'G', 5),
(456, 27, 'G', 5),
(457, 21, 'G', 6),
(458, 22, 'G', 6),
(459, 23, 'G', 6),
(460, 24, 'G', 6),
(461, 25, 'G', 6),
(462, 26, 'G', 6),
(463, 27, 'G', 6),
(464, 21, 'G', 7),
(465, 22, 'G', 7),
(466, 23, 'G', 7),
(467, 24, 'G', 7),
(468, 25, 'G', 7),
(469, 26, 'G', 7),
(470, 27, 'G', 7),
(471, 21, 'G', 8),
(472, 22, 'G', 8),
(473, 23, 'G', 8),
(474, 24, 'G', 8),
(475, 25, 'G', 8),
(476, 26, 'G', 8),
(477, 27, 'G', 8),
(478, 21, 'G', 9),
(479, 22, 'G', 9),
(480, 23, 'G', 9),
(481, 24, 'G', 9),
(482, 25, 'G', 9),
(483, 26, 'G', 9),
(484, 27, 'G', 9),
(485, 21, 'G', 10),
(486, 22, 'G', 10),
(487, 23, 'G', 10),
(488, 24, 'G', 10),
(489, 25, 'G', 10),
(490, 26, 'G', 10),
(491, 27, 'G', 10),
(492, 21, 'H', 1),
(493, 22, 'H', 1),
(494, 23, 'H', 1),
(495, 24, 'H', 1),
(496, 25, 'H', 1),
(497, 26, 'H', 1),
(498, 27, 'H', 1),
(499, 21, 'H', 2),
(500, 22, 'H', 2),
(501, 23, 'H', 2),
(502, 24, 'H', 2),
(503, 25, 'H', 2),
(504, 26, 'H', 2),
(505, 27, 'H', 2),
(506, 21, 'H', 3),
(507, 22, 'H', 3),
(508, 23, 'H', 3),
(509, 24, 'H', 3),
(510, 25, 'H', 3),
(511, 26, 'H', 3),
(512, 27, 'H', 3),
(513, 21, 'H', 4),
(514, 22, 'H', 4),
(515, 23, 'H', 4),
(516, 24, 'H', 4),
(517, 25, 'H', 4),
(518, 26, 'H', 4),
(519, 27, 'H', 4),
(520, 21, 'H', 5),
(521, 22, 'H', 5),
(522, 23, 'H', 5),
(523, 24, 'H', 5),
(524, 25, 'H', 5),
(525, 26, 'H', 5),
(526, 27, 'H', 5),
(527, 21, 'H', 6),
(528, 22, 'H', 6),
(529, 23, 'H', 6),
(530, 24, 'H', 6),
(531, 25, 'H', 6),
(532, 26, 'H', 6),
(533, 27, 'H', 6),
(534, 21, 'H', 7),
(535, 22, 'H', 7),
(536, 23, 'H', 7),
(537, 24, 'H', 7),
(538, 25, 'H', 7),
(539, 26, 'H', 7),
(540, 27, 'H', 7),
(541, 21, 'H', 8),
(542, 22, 'H', 8),
(543, 23, 'H', 8),
(544, 24, 'H', 8),
(545, 25, 'H', 8),
(546, 26, 'H', 8),
(547, 27, 'H', 8),
(548, 21, 'H', 9),
(549, 22, 'H', 9),
(550, 23, 'H', 9),
(551, 24, 'H', 9),
(552, 25, 'H', 9),
(553, 26, 'H', 9),
(554, 27, 'H', 9),
(555, 21, 'H', 10),
(556, 22, 'H', 10),
(557, 23, 'H', 10),
(558, 24, 'H', 10),
(559, 25, 'H', 10),
(560, 26, 'H', 10),
(561, 27, 'H', 10),
(562, 21, 'I', 1),
(563, 22, 'I', 1),
(564, 23, 'I', 1),
(565, 24, 'I', 1),
(566, 25, 'I', 1),
(567, 26, 'I', 1),
(568, 27, 'I', 1),
(569, 21, 'I', 2),
(570, 22, 'I', 2),
(571, 23, 'I', 2),
(572, 24, 'I', 2),
(573, 25, 'I', 2),
(574, 26, 'I', 2),
(575, 27, 'I', 2),
(576, 21, 'I', 3),
(577, 22, 'I', 3),
(578, 23, 'I', 3),
(579, 24, 'I', 3),
(580, 25, 'I', 3),
(581, 26, 'I', 3),
(582, 27, 'I', 3),
(583, 21, 'I', 4),
(584, 22, 'I', 4),
(585, 23, 'I', 4),
(586, 24, 'I', 4),
(587, 25, 'I', 4),
(588, 26, 'I', 4),
(589, 27, 'I', 4),
(590, 21, 'I', 5),
(591, 22, 'I', 5),
(592, 23, 'I', 5),
(593, 24, 'I', 5),
(594, 25, 'I', 5),
(595, 26, 'I', 5),
(596, 27, 'I', 5),
(597, 21, 'I', 6),
(598, 22, 'I', 6),
(599, 23, 'I', 6),
(600, 24, 'I', 6),
(601, 25, 'I', 6),
(602, 26, 'I', 6),
(603, 27, 'I', 6),
(604, 21, 'I', 7),
(605, 22, 'I', 7),
(606, 23, 'I', 7),
(607, 24, 'I', 7),
(608, 25, 'I', 7),
(609, 26, 'I', 7),
(610, 27, 'I', 7),
(611, 21, 'I', 8),
(612, 22, 'I', 8),
(613, 23, 'I', 8),
(614, 24, 'I', 8),
(615, 25, 'I', 8),
(616, 26, 'I', 8),
(617, 27, 'I', 8),
(618, 21, 'I', 9),
(619, 22, 'I', 9),
(620, 23, 'I', 9),
(621, 24, 'I', 9),
(622, 25, 'I', 9),
(623, 26, 'I', 9),
(624, 27, 'I', 9),
(625, 21, 'I', 10),
(626, 22, 'I', 10),
(627, 23, 'I', 10),
(628, 24, 'I', 10),
(629, 25, 'I', 10),
(630, 26, 'I', 10),
(631, 27, 'I', 10),
(632, 21, 'J', 1),
(633, 22, 'J', 1),
(634, 23, 'J', 1),
(635, 24, 'J', 1),
(636, 25, 'J', 1),
(637, 26, 'J', 1),
(638, 27, 'J', 1),
(639, 21, 'J', 2),
(640, 22, 'J', 2),
(641, 23, 'J', 2),
(642, 24, 'J', 2),
(643, 25, 'J', 2),
(644, 26, 'J', 2),
(645, 27, 'J', 2),
(646, 21, 'J', 3),
(647, 22, 'J', 3),
(648, 23, 'J', 3),
(649, 24, 'J', 3),
(650, 25, 'J', 3),
(651, 26, 'J', 3),
(652, 27, 'J', 3),
(653, 21, 'J', 4),
(654, 22, 'J', 4),
(655, 23, 'J', 4),
(656, 24, 'J', 4),
(657, 25, 'J', 4),
(658, 26, 'J', 4),
(659, 27, 'J', 4),
(660, 21, 'J', 5),
(661, 22, 'J', 5),
(662, 23, 'J', 5),
(663, 24, 'J', 5),
(664, 25, 'J', 5),
(665, 26, 'J', 5),
(666, 27, 'J', 5),
(667, 21, 'J', 6),
(668, 22, 'J', 6),
(669, 23, 'J', 6),
(670, 24, 'J', 6),
(671, 25, 'J', 6),
(672, 26, 'J', 6),
(673, 27, 'J', 6),
(674, 21, 'J', 7),
(675, 22, 'J', 7),
(676, 23, 'J', 7),
(677, 24, 'J', 7),
(678, 25, 'J', 7),
(679, 26, 'J', 7),
(680, 27, 'J', 7),
(681, 21, 'J', 8),
(682, 22, 'J', 8),
(683, 23, 'J', 8),
(684, 24, 'J', 8),
(685, 25, 'J', 8),
(686, 26, 'J', 8),
(687, 27, 'J', 8),
(688, 21, 'J', 9),
(689, 22, 'J', 9),
(690, 23, 'J', 9),
(691, 24, 'J', 9),
(692, 25, 'J', 9),
(693, 26, 'J', 9),
(694, 27, 'J', 9),
(695, 21, 'J', 10),
(696, 22, 'J', 10),
(697, 23, 'J', 10),
(698, 24, 'J', 10),
(699, 25, 'J', 10),
(700, 26, 'J', 10),
(701, 27, 'J', 10);

-- --------------------------------------------------------

--
-- Table structure for table `seat_bookings`
--

CREATE TABLE `seat_bookings` (
  `booking_seat_id` int(11) NOT NULL,
  `schedule_id` int(11) NOT NULL,
  `seat_id` int(11) NOT NULL,
  `status` enum('available','reserved','booked') DEFAULT 'available',
  `reserved_until` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `theaters`
--

CREATE TABLE `theaters` (
  `theater_id` int(11) NOT NULL,
  `cinema_id` int(11) NOT NULL,
  `theater_name` varchar(100) NOT NULL,
  `total_seats` int(11) NOT NULL DEFAULT 150,
  `theater_type` varchar(50) DEFAULT 'Standard'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `theaters`
--

INSERT INTO `theaters` (`theater_id`, `cinema_id`, `theater_name`, `total_seats`, `theater_type`) VALUES
(1, 1, 'A廳', 150, 'Standard'),
(2, 1, 'B廳', 150, 'Standard'),
(3, 2, 'IMAX廳', 150, 'Standard'),
(21, 1, 'Hall 1', 100, 'Standard'),
(22, 1, 'Hall 2', 100, 'IMAX'),
(23, 1, 'Hall 3', 100, '4DX'),
(24, 1, 'Hall 4', 100, 'Standard'),
(25, 2, 'Hall 1', 100, 'Standard'),
(26, 2, 'Hall 2', 100, 'Dolby Atmos'),
(27, 2, 'Hall 3', 100, 'Standard'),
(28, 1, 'A廳', 150, 'Standard'),
(29, 1, 'B廳', 150, 'Standard'),
(30, 2, 'IMAX廳', 150, 'Standard');

-- --------------------------------------------------------

--
-- Table structure for table `ticket_types`
--

CREATE TABLE `ticket_types` (
  `ticket_id` int(11) NOT NULL,
  `ticket_name` varchar(100) NOT NULL,
  `price` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `ticket_types`
--

INSERT INTO `ticket_types` (`ticket_id`, `ticket_name`, `price`) VALUES
(1, '成人票', 300.00),
(2, '學生票', 250.00),
(3, '兒童票', 200.00),
(4, '敬老票', 200.00);

-- --------------------------------------------------------

--
-- Table structure for table `topup_records`
--

CREATE TABLE `topup_records` (
  `topup_id` int(11) NOT NULL,
  `member_id` int(11) NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `payment_method` varchar(50) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `topup_records`
--

INSERT INTO `topup_records` (`topup_id`, `member_id`, `amount`, `payment_method`, `created_at`) VALUES
(2, 1, 1000.00, 'credit-card', '2025-12-17 16:53:24');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `account_id` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `birthday` date NOT NULL,
  `phone` varchar(20) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `point_balance` int(11) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `account_id`, `name`, `birthday`, `phone`, `email`, `password`, `created_at`, `point_balance`) VALUES
(1, 'a123', 'a123', '2025-11-25', '0965067064', 'kathleendc86@gmail.com', '$2b$10$OSe5Ig8PumtTixgEC311veLZM2qhM.QNAgYFYauL5w/bCkpy0mS/2', '2025-11-25 06:12:47', 0),
(8, 's123', 's123', '2025-12-03', '0912345678', 'katechen8686@gmail.com', '$2b$10$EjI64bLSnkI0MZkcaAXvKe8AsjyFxH1WiDTSY0DIchdvbL7F5RCfy', '2025-12-03 01:55:52', 0);

-- --------------------------------------------------------

--
-- Table structure for table `use_points`
--

CREATE TABLE `use_points` (
  `id` int(11) NOT NULL,
  `member_id` int(11) NOT NULL,
  `item_id` int(11) NOT NULL,
  `count` int(11) NOT NULL,
  `cost` int(11) NOT NULL,
  `created_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `use_points`
--

INSERT INTO `use_points` (`id`, `member_id`, `item_id`, `count`, `cost`, `created_at`) VALUES
(1, 1, 3, 1, 100, '2025-12-18 02:22:57'),
(2, 1, 3, 1, 100, '2025-12-18 02:23:02'),
(3, 1, 1, 1, 50, '2025-12-18 02:23:09'),
(4, 1, 2, 1, 30, '2025-12-18 02:23:09'),
(5, 1, 3, 1, 100, '2025-12-18 02:23:09'),
(6, 1, 1, 1, 50, '2025-12-18 03:13:55');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `bookings`
--
ALTER TABLE `bookings`
  ADD PRIMARY KEY (`booking_id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `schedule_id` (`schedule_id`);

--
-- Indexes for table `booking_foods`
--
ALTER TABLE `booking_foods`
  ADD PRIMARY KEY (`booking_food_id`),
  ADD KEY `booking_id` (`booking_id`),
  ADD KEY `food_id` (`food_id`);

--
-- Indexes for table `booking_tickets`
--
ALTER TABLE `booking_tickets`
  ADD PRIMARY KEY (`booking_ticket_id`),
  ADD KEY `booking_id` (`booking_id`),
  ADD KEY `ticket_id` (`ticket_id`);

--
-- Indexes for table `cinemas`
--
ALTER TABLE `cinemas`
  ADD PRIMARY KEY (`cinema_id`);

--
-- Indexes for table `events`
--
ALTER TABLE `events`
  ADD PRIMARY KEY (`event_id`);

--
-- Indexes for table `exchange_items`
--
ALTER TABLE `exchange_items`
  ADD PRIMARY KEY (`item_id`);

--
-- Indexes for table `food`
--
ALTER TABLE `food`
  ADD PRIMARY KEY (`food_id`);

--
-- Indexes for table `member_balance`
--
ALTER TABLE `member_balance`
  ADD PRIMARY KEY (`member_id`);

--
-- Indexes for table `movies`
--
ALTER TABLE `movies`
  ADD PRIMARY KEY (`movie_id`);

--
-- Indexes for table `reviews`
--
ALTER TABLE `reviews`
  ADD PRIMARY KEY (`review_id`),
  ADD KEY `movie_id` (`movie_id`),
  ADD KEY `id` (`id`);

--
-- Indexes for table `review_likes`
--
ALTER TABLE `review_likes`
  ADD PRIMARY KEY (`like_id`),
  ADD UNIQUE KEY `unique_like` (`review_id`,`id`),
  ADD KEY `review_likes_ibfk_2` (`id`);

--
-- Indexes for table `schedules`
--
ALTER TABLE `schedules`
  ADD PRIMARY KEY (`schedule_id`),
  ADD KEY `movie_id` (`movie_id`),
  ADD KEY `cinema_id` (`cinema_id`),
  ADD KEY `theater_id` (`theater_id`);

--
-- Indexes for table `seats`
--
ALTER TABLE `seats`
  ADD PRIMARY KEY (`seat_id`),
  ADD KEY `theater_id` (`theater_id`);

--
-- Indexes for table `seat_bookings`
--
ALTER TABLE `seat_bookings`
  ADD PRIMARY KEY (`booking_seat_id`),
  ADD UNIQUE KEY `unique_schedule_seat` (`schedule_id`,`seat_id`),
  ADD KEY `seat_id` (`seat_id`);

--
-- Indexes for table `theaters`
--
ALTER TABLE `theaters`
  ADD PRIMARY KEY (`theater_id`),
  ADD KEY `cinema_id` (`cinema_id`);

--
-- Indexes for table `ticket_types`
--
ALTER TABLE `ticket_types`
  ADD PRIMARY KEY (`ticket_id`);

--
-- Indexes for table `topup_records`
--
ALTER TABLE `topup_records`
  ADD PRIMARY KEY (`topup_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `account_id` (`account_id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `use_points`
--
ALTER TABLE `use_points`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `bookings`
--
ALTER TABLE `bookings`
  MODIFY `booking_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `booking_foods`
--
ALTER TABLE `booking_foods`
  MODIFY `booking_food_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `booking_tickets`
--
ALTER TABLE `booking_tickets`
  MODIFY `booking_ticket_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `exchange_items`
--
ALTER TABLE `exchange_items`
  MODIFY `item_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `reviews`
--
ALTER TABLE `reviews`
  MODIFY `review_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `review_likes`
--
ALTER TABLE `review_likes`
  MODIFY `like_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `schedules`
--
ALTER TABLE `schedules`
  MODIFY `schedule_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- AUTO_INCREMENT for table `seats`
--
ALTER TABLE `seats`
  MODIFY `seat_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=702;

--
-- AUTO_INCREMENT for table `seat_bookings`
--
ALTER TABLE `seat_bookings`
  MODIFY `booking_seat_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `theaters`
--
ALTER TABLE `theaters`
  MODIFY `theater_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=31;

--
-- AUTO_INCREMENT for table `ticket_types`
--
ALTER TABLE `ticket_types`
  MODIFY `ticket_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `topup_records`
--
ALTER TABLE `topup_records`
  MODIFY `topup_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `use_points`
--
ALTER TABLE `use_points`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `bookings`
--
ALTER TABLE `bookings`
  ADD CONSTRAINT `bookings_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`),
  ADD CONSTRAINT `bookings_ibfk_2` FOREIGN KEY (`schedule_id`) REFERENCES `schedules` (`schedule_id`);

--
-- Constraints for table `booking_foods`
--
ALTER TABLE `booking_foods`
  ADD CONSTRAINT `booking_foods_ibfk_1` FOREIGN KEY (`booking_id`) REFERENCES `bookings` (`booking_id`),
  ADD CONSTRAINT `booking_foods_ibfk_2` FOREIGN KEY (`food_id`) REFERENCES `food` (`food_id`);

--
-- Constraints for table `booking_tickets`
--
ALTER TABLE `booking_tickets`
  ADD CONSTRAINT `booking_tickets_ibfk_1` FOREIGN KEY (`booking_id`) REFERENCES `bookings` (`booking_id`),
  ADD CONSTRAINT `booking_tickets_ibfk_2` FOREIGN KEY (`ticket_id`) REFERENCES `ticket_types` (`ticket_id`);

--
-- Constraints for table `reviews`
--
ALTER TABLE `reviews`
  ADD CONSTRAINT `reviews_ibfk_1` FOREIGN KEY (`movie_id`) REFERENCES `movies` (`movie_id`),
  ADD CONSTRAINT `reviews_ibfk_2` FOREIGN KEY (`id`) REFERENCES `users` (`id`);

--
-- Constraints for table `review_likes`
--
ALTER TABLE `review_likes`
  ADD CONSTRAINT `review_likes_ibfk_1` FOREIGN KEY (`review_id`) REFERENCES `reviews` (`review_id`) ON DELETE CASCADE,
  ADD CONSTRAINT `review_likes_ibfk_2` FOREIGN KEY (`id`) REFERENCES `users` (`id`);

--
-- Constraints for table `schedules`
--
ALTER TABLE `schedules`
  ADD CONSTRAINT `schedules_ibfk_1` FOREIGN KEY (`movie_id`) REFERENCES `movies` (`movie_id`),
  ADD CONSTRAINT `schedules_ibfk_2` FOREIGN KEY (`cinema_id`) REFERENCES `cinemas` (`cinema_id`),
  ADD CONSTRAINT `schedules_ibfk_3` FOREIGN KEY (`theater_id`) REFERENCES `theaters` (`theater_id`);

--
-- Constraints for table `seats`
--
ALTER TABLE `seats`
  ADD CONSTRAINT `seats_ibfk_1` FOREIGN KEY (`theater_id`) REFERENCES `theaters` (`theater_id`);

--
-- Constraints for table `seat_bookings`
--
ALTER TABLE `seat_bookings`
  ADD CONSTRAINT `seat_bookings_ibfk_1` FOREIGN KEY (`schedule_id`) REFERENCES `schedules` (`schedule_id`),
  ADD CONSTRAINT `seat_bookings_ibfk_2` FOREIGN KEY (`seat_id`) REFERENCES `seats` (`seat_id`);

--
-- Constraints for table `theaters`
--
ALTER TABLE `theaters`
  ADD CONSTRAINT `theaters_ibfk_1` FOREIGN KEY (`cinema_id`) REFERENCES `cinemas` (`cinema_id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
