// =========================================================
// i18n.js · Le site en 4 langues : français, anglais, espagnol, chinois
// Le texte français reste dans index.html. Ce fichier contient les
// traductions : la clé est la phrase française, telle qu'elle apparaît
// dans la page (espaces en trop ignorés).
// Pour ajouter ou corriger une traduction, modifiez simplement le
// dictionnaire ci-dessous.
// =========================================================

const LANGS = ["fr", "en", "es", "zh"];
const HTML_LANG = { fr: "fr", en: "en", es: "es", zh: "zh-Hans" };

const T = {
  // ---- Mise à jour avec le CV (décembre 2026) ----
  "Portfolio de Christoph Tchonang, élève ingénieur en robotique et instrumentation à Polytech Dijon, en recherche de stage.": { en: "Portfolio of Christoph Tchonang, robotics and instrumentation engineering student at Polytech Dijon, looking for an internship.", es: "Portafolio de Christoph Tchonang, estudiante de ingeniería en robótica e instrumentación en Polytech Dijon, en busca de prácticas.", zh: "Christoph Tchonang 的作品集，第戎理工学院（Polytech Dijon）机器人与仪器工程专业学生，正在寻找实习机会。" },
  "Élève ingénieur en première année, robotique et instrumentation, à Polytech Dijon. Je recherche un stage de 3 mois en robotique, de juin à août 2027.": { en: "First-year engineering student in robotics and instrumentation at Polytech Dijon. I am looking for a 3-month internship in robotics, from June to August 2027.", es: "Estudiante de primer año de ingeniería, robótica e instrumentación, en Polytech Dijon. Busco unas prácticas de 3 meses en robótica, de junio a agosto de 2027.", zh: "第戎理工学院机器人与仪器专业工程师阶段一年级学生。正在寻找2027年6月至8月、为期3个月的机器人方向实习。" },
  "Mon CV (PDF)": { en: "My résumé (PDF)", es: "Mi CV (PDF)", zh: "我的简历（PDF）" },
  "02 · Expérience": { en: "02 · Experience", es: "02 · Experiencia", zh: "02 · 实习经历" },
  "ÉLÈVE INGÉNIEUR · ROBOTIQUE ET INSTRUMENTATION": { en: "ENGINEERING STUDENT · ROBOTICS AND INSTRUMENTATION", es: "ESTUDIANTE DE INGENIERÍA · ROBÓTICA E INSTRUMENTACIÓN", zh: "工程专业学生 · 机器人与仪器" },
  "Cycle ingénieur (1re année), robotique et instrumentation": { en: "Engineering degree (1st year), robotics and instrumentation", es: "Ciclo de ingeniería (1.er año), robótica e instrumentación", zh: "工程师阶段（一年级），机器人与仪器" },
  "Robot mobile jaune et noir, imprimé en 3D, en train de monter un escalier": { en: "Yellow and black 3D-printed mobile robot climbing stairs", es: "Robot móvil amarillo y negro, impreso en 3D, subiendo una escalera", zh: "正在爬楼梯的黄黑色 3D 打印移动机器人" },
  "Couveuse en bois avec deux plateaux à œufs et un écran de contrôle": { en: "Wooden incubator with two egg trays and a control display", es: "Incubadora de madera con dos bandejas de huevos y una pantalla de control", zh: "带两层蛋盘和控制显示屏的木制孵化器" },
  "PROJET_04 · EN ÉQUIPE": { en: "PROJECT_04 · TEAM", es: "PROYECTO_04 · EN EQUIPO", zh: "项目_04 · 团队合作" },
  "Robot mobile qui monte les escaliers": { en: "Stair-climbing mobile robot", es: "Robot móvil que sube escaleras", zh: "爬楼梯移动机器人" },
  "Modélisation, conception et impression 3D d'un robot qui s'adapte à la hauteur des marches et s'arrête en haut de l'escalier.": { en: "Modeling, design and 3D printing of a robot that adapts to the height of the steps and stops at the top of the stairs.", es: "Modelado, diseño e impresión 3D de un robot que se adapta a la altura de los escalones y se detiene al final de la escalera.", zh: "对一台能适应台阶高度并在楼梯顶端停下的机器人进行建模、设计与 3D 打印。" },
  "Welldone & Co Limited · Cameroun": { en: "Welldone & Co Limited · Cameroon", es: "Welldone & Co Limited · Camerún", zh: "Welldone & Co Limited · 喀麦隆" },
  "02 // EXPÉRIENCE": { en: "02 // EXPERIENCE", es: "02 // EXPERIENCIA", zh: "02 // 实习经历" },
  "Deux stages, deux machines.": { en: "Two internships, two machines.", es: "Dos prácticas, dos máquinas.", zh: "两段实习，两台机器。" },
  "Réalisés chez Welldone & Co Limited, pendant ma formation à l'IAI Cameroun.": { en: "Completed at Welldone & Co Limited, during my studies at IAI Cameroon.", es: "Realizadas en Welldone & Co Limited, durante mi formación en el IAI Camerún.", zh: "在喀麦隆 IAI 学习期间，于 Welldone & Co Limited 完成。" },
  "STAGE DE FIN D'ÉTUDES · 2025 · 3 MOIS": { en: "FINAL-YEAR INTERNSHIP · 2025 · 3 MONTHS", es: "PRÁCTICAS DE FIN DE ESTUDIOS · 2025 · 3 MESES", zh: "毕业实习 · 2025 · 3 个月" },
  "Robot transporteur d'échantillons médicaux": { en: "Medical sample transport robot", es: "Robot transportador de muestras médicas", zh: "医疗样本运输机器人" },
  "Conception et sécurisation du pilotage à distance d'une voiture robotisée. Son ESP32-CAM envoie un flux vidéo en temps réel à un programme de reconnaissance faciale sur PC.": { en: "Design and security of the remote control system for a robotic car. Its ESP32-CAM streams live video to a facial recognition program on a PC.", es: "Diseño y protección del control a distancia de un coche robotizado. Su ESP32-CAM envía vídeo en tiempo real a un programa de reconocimiento facial en un PC.", zh: "设计机器人小车的远程操控系统并保障其安全。车载 ESP32-CAM 将实时视频传输到电脑上的人脸识别程序。" },
  "STAGE DE DTS · 2024 – 2025 · 3 MOIS": { en: "TECHNICIAN DIPLOMA INTERNSHIP · 2024 – 2025 · 3 MONTHS", es: "PRÁCTICAS DE TÉCNICO SUPERIOR · 2024 – 2025 · 3 MESES", zh: "高级技师实习 · 2024 – 2025 · 3 个月" },
  "Couveuse connectée intelligente": { en: "Smart connected egg incubator", es: "Incubadora conectada inteligente", zh: "智能联网孵化器" },
  "Conception d'un incubateur automatisé : retournement des œufs, régulation de la température et suivi de l'humidité.": { en: "Design of an automated incubator: egg turning, temperature control and humidity monitoring.", es: "Diseño de una incubadora automatizada: volteo de los huevos, regulación de la temperatura y control de la humedad.", zh: "设计自动孵化器：自动翻蛋、温度调节与湿度监测。" },
  "Capteurs": { en: "Sensors", es: "Sensores", zh: "传感器" },
  "IoT et embarqué": { en: "IoT and embedded systems", es: "IoT y sistemas embebidos", zh: "物联网与嵌入式" },
  "Arduino, ESP32, ESP32-CAM, capteurs et actionneurs": { en: "Arduino, ESP32, ESP32-CAM, sensors and actuators", es: "Arduino, ESP32, ESP32-CAM, sensores y actuadores", zh: "Arduino、ESP32、ESP32-CAM、传感器与执行器" },
  "CAO et prototypage": { en: "CAD and prototyping", es: "CAD y prototipado", zh: "CAD 与原型制作" },
  "SolidWorks, impression 3D": { en: "SolidWorks, 3D printing", es: "SolidWorks, impresión 3D", zh: "SolidWorks、3D 打印" },
  "Développement": { en: "Software development", es: "Desarrollo", zh: "软件开发" },
  "Réseaux et systèmes": { en: "Networks and systems", es: "Redes y sistemas", zh: "网络与系统" },
  "Français": { en: "French", es: "Francés", zh: "法语" },
  "langue maternelle": { en: "native", es: "lengua materna", zh: "母语" },
  "Anglais": { en: "English", es: "Inglés", zh: "英语" },
  "intermédiaire": { en: "intermediate", es: "intermedio", zh: "中级" },
  "Espagnol": { en: "Spanish", es: "Español", zh: "西班牙语" },
  "débutant": { en: "beginner", es: "principiante", zh: "初级" },
  "Chinois": { en: "Chinese", es: "Chino", zh: "中文" },
  "débutant, HSK 1": { en: "beginner, HSK 1", es: "principiante, HSK 1", zh: "初级，HSK 1" },
  "Mobilité : permis B": { en: "Mobility: category B driving licence", es: "Movilidad: permiso de conducir B", zh: "出行：持有B类驾驶执照" },
  "Hors ligne : robotique, football, coiffure homme, création de contenu": { en: "Offline: robotics, football, men's hairdressing, content creation", es: "Fuera de línea: robótica, fútbol, peluquería masculina, creación de contenido", zh: "离线时间：机器人、足球、男士理发、内容创作" },
  "> diagnostic --competences": { en: "> diagnostic --skills", es: "> diagnostico --competencias", zh: "> diagnostic --技能" },
  "> diagnostic --langues": { en: "> diagnostic --languages", es: "> diagnostico --idiomas", zh: "> diagnostic --语言" },
  "> statut : en recherche de stage": { en: "> status: looking for an internship", es: "> estado: en busca de prácticas", zh: "> 状态：正在寻找实习" },
  "Certificat Cybercriminalité, ONUDC": { en: "Cybercrime certificate, UNODC", es: "Certificado de ciberdelincuencia, UNODC", zh: "网络犯罪证书，联合国毒品和犯罪问题办公室" },
  "CERT_09 · ONUDC": { en: "CERT_09 · UNODC", es: "CERT_09 · UNODC", zh: "CERT_09 · UNODC" },
  "Cybercriminalité": { en: "Cybercrime", es: "Ciberdelincuencia", zh: "网络犯罪" },
  "Comprendre la cybercriminalité et ses enjeux.": { en: "Understanding cybercrime and what is at stake.", es: "Comprender la ciberdelincuencia y sus retos.", zh: "了解网络犯罪及其影响。" },

  // ---- Titre de l'onglet, description, accessibilité ----
  "Christoph Tchonang · Portfolio robotique": { en: "Christoph Tchonang · Robotics portfolio", es: "Christoph Tchonang · Portafolio de robótica", zh: "Christoph Tchonang · 机器人作品集" },
  "Portfolio de Christoph Tchonang, élève ingénieur en robotique à Polytech Dijon.": { en: "Portfolio of Christoph Tchonang, robotics engineering student at Polytech Dijon.", es: "Portafolio de Christoph Tchonang, estudiante de ingeniería robótica en Polytech Dijon.", zh: "Christoph Tchonang 的作品集，第戎理工学院（Polytech Dijon）机器人工程专业学生。" },
  "Christoph Tchonang, retour en haut": { en: "Christoph Tchonang, back to top", es: "Christoph Tchonang, volver arriba", zh: "Christoph Tchonang，返回顶部" },
  "Christoph Tchonang — Robotique": { en: "Christoph Tchonang — Robotics", es: "Christoph Tchonang — Robótica", zh: "Christoph Tchonang — 机器人" },
  "Menu principal": { en: "Main menu", es: "Menú principal", zh: "主菜单" },
  "Langue": { en: "Language", es: "Idioma", zh: "语言" },

  // ---- Menu ----
  "01 · Projets": { en: "01 · Projects", es: "01 · Proyectos", zh: "01 · 项目" },
  "03 · Méthode": { en: "03 · Method", es: "03 · Método", zh: "03 · 方法" },
  "04 · À propos": { en: "04 · About", es: "04 · Sobre mí", zh: "04 · 关于我" },
  "05 · Parcours": { en: "05 · Background", es: "05 · Trayectoria", zh: "05 · 经历" },
  "06 · Certifications": { en: "06 · Certifications", es: "06 · Certificaciones", zh: "06 · 证书" },
  "07 · Contact": { en: "07 · Contact", es: "07 · Contacto", zh: "07 · 联系" },
  "EN LIGNE": { en: "ONLINE", es: "EN LÍNEA", zh: "在线" },

  // ---- Accueil ----
  "// INITIALISATION · CHRISTOPH TCHONANG": { en: "// INITIALIZING · CHRISTOPH TCHONANG", es: "// INICIALIZANDO · CHRISTOPH TCHONANG", zh: "// 初始化 · CHRISTOPH TCHONANG" },
  "Je donne du mouvement aux idées": { en: "I bring ideas to motion", es: "Doy movimiento a las ideas", zh: "让想法动起来" },
  "Élève ingénieur en robotique à Polytech Dijon : robots industriels, cobots, conception mécatronique et impression 3D.": { en: "Robotics engineering student at Polytech Dijon: industrial robots, cobots, mechatronic design and 3D printing.", es: "Estudiante de ingeniería robótica en Polytech Dijon: robots industriales, cobots, diseño mecatrónico e impresión 3D.", zh: "第戎理工学院机器人工程专业学生：工业机器人、协作机器人、机电一体化设计与 3D 打印。" },
  "Voir mes projets": { en: "See my projects", es: "Ver mis proyectos", zh: "查看我的项目" },
  "Me contacter": { en: "Contact me", es: "Contactarme", zh: "联系我" },
  "SIMULATION 3D · BRAS 6 AXES": { en: "3D SIMULATION · 6-AXIS ARM", es: "SIMULACIÓN 3D · BRAZO DE 6 EJES", zh: "3D 仿真 · 六轴机械臂" },
  "CYCLE · PICK & PLACE EN BOUCLE": { en: "CYCLE · PICK & PLACE LOOP", es: "CICLO · PICK & PLACE EN BUCLE", zh: "循环 · 连续抓取与放置" },
  "CAMÉRA · BOUGEZ LA SOURIS": { en: "CAMERA · MOVE YOUR MOUSE", es: "CÁMARA · MUEVE EL RATÓN", zh: "镜头 · 移动鼠标" },

  // ---- Bandeau ----
  "Robotique industrielle": { en: "Industrial robotics", es: "Robótica industrial", zh: "工业机器人" },
  "Cobotique": { en: "Cobotics", es: "Cobótica", zh: "协作机器人" },
  "Mécatronique": { en: "Mechatronics", es: "Mecatrónica", zh: "机电一体化" },
  "Vision par ordinateur": { en: "Computer vision", es: "Visión artificial", zh: "计算机视觉" },
  "Impression 3D": { en: "3D printing", es: "Impresión 3D", zh: "3D 打印" },
  "Automatique": { en: "Control engineering", es: "Automática", zh: "自动控制" },

  // ---- Projets ----
  "01 // PROJETS": { en: "01 // PROJECTS", es: "01 // PROYECTOS", zh: "01 // 项目" },
  "Des robots, du code, des prototypes.": { en: "Robots, code, prototypes.", es: "Robots, código, prototipos.", zh: "机器人、代码、原型。" },
  "Réalisés sur le plateau robotique de Polytech Dijon, seul ou avec mes camarades.": { en: "Built on the Polytech Dijon robotics platform, on my own or with classmates.", es: "Realizados en la plataforma de robótica de Polytech Dijon, solo o con mis compañeros.", zh: "在第戎理工学院机器人实训平台上完成，独立或与同学合作。" },
  "PROJET PHARE": { en: "FEATURED PROJECT", es: "PROYECTO DESTACADO", zh: "重点项目" },
  "PROJET_01 · RÉALISÉ PAR MOI": { en: "PROJECT_01 · SOLO", es: "PROYECTO_01 · REALIZADO POR MÍ", zh: "项目_01 · 独立完成" },
  "Cellule pick & place avec un robot FANUC": { en: "Pick & place cell with a FANUC robot", es: "Célula pick & place con un robot FANUC", zh: "FANUC 机器人抓取放置工作站" },
  "J'ai programmé un robot industriel FANUC ER-4iA pour saisir des macarons sur un plateau et les déposer automatiquement dans leur boîte, à l'intérieur d'une cellule robotisée sécurisée.": { en: "I programmed a FANUC ER-4iA industrial robot to pick macarons from a tray and place them automatically in their box, inside a safety-enclosed robotic cell.", es: "Programé un robot industrial FANUC ER-4iA para tomar macarons de una bandeja y depositarlos automáticamente en su caja, dentro de una célula robotizada protegida.", zh: "我为 FANUC ER-4iA 工业机器人编程，使其在安全防护的机器人工作站内，从托盘上抓取马卡龙并自动放入包装盒。" },
  "Pick & place": { en: "Pick & place", es: "Pick & place", zh: "抓取与放置" },
  "Cellule robotisée": { en: "Robotic cell", es: "Célula robotizada", zh: "机器人工作站" },
  "PROJET_02 · EN ÉQUIPE": { en: "PROJECT_02 · TEAM", es: "PROYECTO_02 · EN EQUIPO", zh: "项目_02 · 团队合作" },
  "Pièces conçues et imprimées en 3D": { en: "Parts designed and 3D printed", es: "Piezas diseñadas e impresas en 3D", zh: "零件设计与 3D 打印" },
  "Conception puis impression 3D de pièces sur une Bambu Lab : supports, entretoises et pièces en treillis allégées.": { en: "CAD design and 3D printing of parts on a Bambu Lab printer: brackets, spacers and lightweight lattice parts.", es: "Diseño e impresión 3D de piezas en una Bambu Lab: soportes, separadores y piezas aligeradas en celosía.", zh: "在 Bambu Lab 打印机上设计并 3D 打印零件：支架、垫块和轻量化网格结构件。" },
  "CAO": { en: "CAD", es: "CAD", zh: "CAD" },
  "Prototypage": { en: "Prototyping", es: "Prototipado", zh: "原型制作" },
  "PROJET_03 · EN ÉQUIPE": { en: "PROJECT_03 · TEAM", es: "PROYECTO_03 · EN EQUIPO", zh: "项目_03 · 团队合作" },
  "Cobots Niryo Ned2 & convoyeur": { en: "Niryo Ned2 cobots & conveyor", es: "Cobots Niryo Ned2 y cinta transportadora", zh: "Niryo Ned2 协作机器人与传送带" },
  "Programmation de cobots Niryo Ned2 reliés à un convoyeur, pour trier des pièces par couleur et par forme.": { en: "Programming Niryo Ned2 cobots linked to a conveyor to sort parts by color and shape.", es: "Programación de cobots Niryo Ned2 conectados a una cinta transportadora para clasificar piezas por color y forma.", zh: "为连接传送带的 Niryo Ned2 协作机器人编程，按颜色和形状分拣零件。" },
  "Convoyeur": { en: "Conveyor", es: "Cinta transportadora", zh: "传送带" },
  "Tri automatique": { en: "Automatic sorting", es: "Clasificación automática", zh: "自动分拣" },

  // ---- Méthode ----
  "03 // MÉTHODE": { en: "03 // METHOD", es: "03 // MÉTODO", zh: "03 // 方法" },
  "Percevoir, planifier, agir. En boucle.": { en: "Sense, plan, act. In a loop.", es: "Percibir, planificar, actuar. En bucle.", zh: "感知、规划、执行，循环往复。" },
  "Percevoir": { en: "Sense", es: "Percibir", zh: "感知" },
  "Capteurs, vision, mesures : comprendre l'environnement avant de bouger.": { en: "Sensors, vision, measurements: understand the environment before moving.", es: "Sensores, visión, mediciones: entender el entorno antes de moverse.", zh: "传感器、视觉、测量：行动之前先理解环境。" },
  "Planifier": { en: "Plan", es: "Planificar", zh: "规划" },
  "Modéliser, calculer les trajectoires, choisir la bonne stratégie.": { en: "Model, compute trajectories, choose the right strategy.", es: "Modelar, calcular trayectorias, elegir la estrategia adecuada.", zh: "建模、计算轨迹、选择合适的策略。" },
  "Agir": { en: "Act", es: "Actuar", zh: "执行" },
  "Commander les actionneurs, avec précision et en sécurité.": { en: "Drive the actuators, precisely and safely.", es: "Controlar los actuadores con precisión y seguridad.", zh: "精准、安全地控制执行器。" },
  "Itérer": { en: "Iterate", es: "Iterar", zh: "迭代" },
  "Tester, mesurer, corriger. Puis recommencer, en mieux.": { en: "Test, measure, fix. Then do it again, better.", es: "Probar, medir, corregir. Y volver a empezar, mejor.", zh: "测试、测量、修正，然后做得更好。" },

  // ---- À propos ----
  "04 // À PROPOS": { en: "04 // ABOUT", es: "04 // SOBRE MÍ", zh: "04 // 关于我" },
  "Moitié mécanique, moitié code.": { en: "Half mechanics, half code.", es: "Mitad mecánica, mitad código.", zh: "一半机械，一半代码。" },
  "Passionné par la ROBOTIQUE, l'interconnexion des systèmes, le développement IoT et l'administration réseau. J'aime concevoir des solutions intelligentes qui lient le code au monde physique.": { en: "Passionate about ROBOTICS, system interconnection, IoT development and network administration. I love designing smart solutions that connect code to the physical world.", es: "Apasionado por la ROBÓTICA, la interconexión de sistemas, el desarrollo IoT y la administración de redes. Me gusta diseñar soluciones inteligentes que unen el código con el mundo físico.", zh: "热爱机器人、系统互联、物联网开发和网络管理。我喜欢设计把代码与物理世界连接起来的智能方案。" },
  "ID VÉRIFIÉ ✓": { en: "ID VERIFIED ✓", es: "ID VERIFICADO ✓", zh: "身份已验证 ✓" },
  "ÉLÈVE INGÉNIEUR · ROBOTIQUE": { en: "ENGINEERING STUDENT · ROBOTICS", es: "ESTUDIANTE DE INGENIERÍA · ROBÓTICA", zh: "工程专业学生 · 机器人" },
  "> diagnostic --domaines": { en: "> diagnostic --domains", es: "> diagnostico --dominios", zh: "> diagnostic --领域" },
  "Robotique & cobotique": { en: "Robotics & cobotics", es: "Robótica y cobótica", zh: "机器人与协作机器人" },
  "Mécatronique & CAO": { en: "Mechatronics & CAD", es: "Mecatrónica y CAD", zh: "机电一体化与 CAD" },
  "Programmation embarquée": { en: "Embedded programming", es: "Programación embebida", zh: "嵌入式编程" },
  "Automatique & contrôle": { en: "Automation & control", es: "Automática y control", zh: "自动化与控制" },
  "> statut : prêt pour de nouveaux projets": { en: "> status: ready for new projects", es: "> estado: listo para nuevos proyectos", zh: "> 状态：随时可以开始新项目" },
  "// SUR LE PLATEAU ROBOTIQUE · POLYTECH DIJON": { en: "// ON THE ROBOTICS PLATFORM · POLYTECH DIJON", es: "// EN LA PLATAFORMA DE ROBÓTICA · POLYTECH DIJON", zh: "// 在机器人实训平台 · POLYTECH DIJON" },
  "Sur le plateau robotique": { en: "On the robotics platform", es: "En la plataforma de robótica", zh: "在机器人实训平台" },
  "Au poste de programmation": { en: "At the programming station", es: "En el puesto de programación", zh: "在编程工位" },
  "Avec l'équipe projet": { en: "With the project team", es: "Con el equipo del proyecto", zh: "与项目团队一起" },

  // ---- Parcours ----
  "05 // PARCOURS": { en: "05 // BACKGROUND", es: "05 // TRAYECTORIA", zh: "05 // 经历" },
  "De Yaoundé à Dijon.": { en: "From Yaoundé to Dijon.", es: "De Yaundé a Dijon.", zh: "从雅温得到第戎。" },
  "Des réseaux informatiques à la robotique : un parcours entre le Cameroun et la France.": { en: "From computer networks to robotics: a path between Cameroon and France.", es: "De las redes informáticas a la robótica: una trayectoria entre Camerún y Francia.", zh: "从计算机网络到机器人：一段横跨喀麦隆与法国的历程。" },
  "2026 – AUJOURD'HUI · EN COURS": { en: "2026 – PRESENT · IN PROGRESS", es: "2026 – HOY · EN CURSO", zh: "2026 – 至今 · 在读" },
  "Diplôme d'ingénieur, spécialité robotique": { en: "Engineering degree, robotics major", es: "Título de ingeniero, especialidad robótica", zh: "工程师学位，机器人方向" },
  "Polytech Dijon · Dijon, France": { en: "Polytech Dijon · Dijon, France", es: "Polytech Dijon · Dijon, Francia", zh: "第戎理工学院 · 法国第戎" },
  "Commande de robots, systèmes embarqués, vision par ordinateur et mécatronique.": { en: "Robot control, embedded systems, computer vision and mechatronics.", es: "Control de robots, sistemas embebidos, visión artificial y mecatrónica.", zh: "机器人控制、嵌入式系统、计算机视觉与机电一体化。" },
  "2026 · DIPLÔMÉ": { en: "2026 · GRADUATED", es: "2026 · TITULADO", zh: "2026 · 已毕业" },
  "Ingénieur des travaux informatiques & Licence 3, option systèmes et réseaux": { en: "Computer engineering degree & Bachelor's (Licence 3), systems and networks track", es: "Ingeniero técnico en informática y Licenciatura (Licence 3), opción sistemas y redes", zh: "计算机工程师文凭及学士学位（Licence 3），系统与网络方向" },
  "Institut Africain d'Informatique (IAI) · Yaoundé, Cameroun": { en: "African Institute of Computer Science (IAI) · Yaoundé, Cameroon", es: "Instituto Africano de Informática (IAI) · Yaundé, Camerún", zh: "非洲信息学院（IAI）· 喀麦隆雅温得" },
  "Administration réseau (OSPF, BGP, VLAN), architecture logicielle, développement d'applications et Internet des objets.": { en: "Network administration (OSPF, BGP, VLAN), software architecture, application development and the Internet of Things.", es: "Administración de redes (OSPF, BGP, VLAN), arquitectura de software, desarrollo de aplicaciones e Internet de las cosas.", zh: "网络管理（OSPF、BGP、VLAN）、软件架构、应用开发与物联网。" },
  "Diplôme de technicien supérieur": { en: "Higher technician diploma", es: "Diploma de técnico superior", zh: "高级技师文凭" },
  "Algorithmique, maintenance des systèmes, réseaux locaux et développement d'applications web et mobiles.": { en: "Algorithms, systems maintenance, local networks and web and mobile app development.", es: "Algoritmia, mantenimiento de sistemas, redes locales y desarrollo de aplicaciones web y móviles.", zh: "算法、系统维护、局域网以及网页与移动应用开发。" },
  "Baccalauréat scientifique": { en: "Scientific baccalaureate (high school diploma)", es: "Bachillerato científico", zh: "理科高中会考文凭" },
  "Collège la Perle Plus · Yaoundé, Cameroun": { en: "Collège la Perle Plus · Yaoundé, Cameroon", es: "Collège la Perle Plus · Yaundé, Camerún", zh: "Collège la Perle Plus · 喀麦隆雅温得" },
  "Mathématiques, physique, chimie et informatique.": { en: "Mathematics, physics, chemistry and computer science.", es: "Matemáticas, física, química e informática.", zh: "数学、物理、化学与信息技术。" },

  // ---- Certifications ----
  "06 // CERTIFICATIONS": { en: "06 // CERTIFICATIONS", es: "06 // CERTIFICACIONES", zh: "06 // 证书" },
  "Validé. Certifié. Opérationnel.": { en: "Validated. Certified. Operational.", es: "Validado. Certificado. Operativo.", zh: "已验证。已认证。可上岗。" },
  "Chaque certification peut être vérifiée en ligne sur la plateforme officielle de l'organisme.": { en: "Each certification can be verified online on the issuer's official platform.", es: "Cada certificación puede verificarse en línea en la plataforma oficial del organismo.", zh: "每项证书都可以在颁发机构的官方平台上在线验证。" },
  "Robotique et automatisme": { en: "Robotics and automation", es: "Robótica y automatización", zh: "机器人与自动化" },
  "Les bases de l'automatisme et de la robotique.": { en: "The fundamentals of automation and robotics.", es: "Los fundamentos de la automatización y la robótica.", zh: "自动化与机器人基础。" },
  "Voir ↗": { en: "View ↗", es: "Ver ↗", zh: "查看 ↗" },
  "Vérifier ↗": { en: "Verify ↗", es: "Verificar ↗", zh: "验证 ↗" },
  "Programmation C++": { en: "C++ programming", es: "Programación en C++", zh: "C++ 编程" },
  "Le langage C++ appliqué à la programmation des cartes Arduino et ESP32.": { en: "C++ applied to programming Arduino and ESP32 boards.", es: "El lenguaje C++ aplicado a la programación de placas Arduino y ESP32.", zh: "将 C++ 应用于 Arduino 和 ESP32 开发板编程。" },
  "Programmation Python": { en: "Python programming", es: "Programación en Python", zh: "Python 编程" },
  "Les bases de Python pour la science des données, l'IA et la robotique.": { en: "Python fundamentals for data science, AI and robotics.", es: "Los fundamentos de Python para ciencia de datos, IA y robótica.", zh: "面向数据科学、人工智能和机器人的 Python 基础。" },
  "Introduction à l'Internet des objets": { en: "Introduction to the Internet of Things", es: "Introducción al Internet de las cosas", zh: "物联网入门" },
  "Comment les objets connectés et les systèmes embarqués communiquent.": { en: "How connected devices and embedded systems communicate.", es: "Cómo se comunican los objetos conectados y los sistemas embebidos.", zh: "联网设备与嵌入式系统如何通信。" },
  "Introduction à la cybersécurité": { en: "Introduction to cybersecurity", es: "Introducción a la ciberseguridad", zh: "网络安全入门" },
  "Les menaces actuelles et les techniques de sécurité utilisées en entreprise.": { en: "Current threats and the security techniques used in companies.", es: "Las amenazas actuales y las técnicas de seguridad usadas en las empresas.", zh: "当前的安全威胁以及企业使用的安全技术。" },
  "Sécurité des terminaux": { en: "Endpoint security", es: "Seguridad de terminales", zh: "终端安全" },
  "Les types de réseaux, leurs topologies et leur sécurisation.": { en: "Network types, their topologies and how to secure them.", es: "Los tipos de redes, sus topologías y cómo protegerlas.", zh: "网络类型、拓扑结构及其安全防护。" },
  "Introduction à la science des données": { en: "Introduction to data science", es: "Introducción a la ciencia de datos", zh: "数据科学入门" },
  "Les outils de traitement et de visualisation des données.": { en: "Tools for processing and visualizing data.", es: "Las herramientas de procesamiento y visualización de datos.", zh: "数据处理与可视化工具。" },
  "Politiques et procédures de sécurité": { en: "Security policies and procedures", es: "Políticas y procedimientos de seguridad", zh: "安全政策与流程" },
  "Élaborer et mettre en œuvre des politiques de sécurité pour se protéger des attaques.": { en: "Designing and implementing security policies to protect against attacks.", es: "Elaborar y aplicar políticas de seguridad para protegerse de los ataques.", zh: "制定并实施安全政策，防范网络攻击。" },
  "Certificat Robotique et automatisme, Nova Savoir": { en: "Robotics and automation certificate, Nova Savoir", es: "Certificado de robótica y automatización, Nova Savoir", zh: "机器人与自动化证书，Nova Savoir" },
  "Badge Certification C++, Cisco Networking Academy": { en: "C++ certification badge, Cisco Networking Academy", es: "Insignia de certificación C++, Cisco Networking Academy", zh: "C++ 认证徽章，思科网络学院" },
  "Badge Certification Python, Cisco Networking Academy": { en: "Python certification badge, Cisco Networking Academy", es: "Insignia de certificación Python, Cisco Networking Academy", zh: "Python 认证徽章，思科网络学院" },
  "Badge Introduction à l'Internet des objets, Cisco Networking Academy": { en: "Introduction to the Internet of Things badge, Cisco Networking Academy", es: "Insignia Introducción al Internet de las cosas, Cisco Networking Academy", zh: "物联网入门徽章，思科网络学院" },
  "Badge Introduction à la cybersécurité, Cisco Networking Academy": { en: "Introduction to cybersecurity badge, Cisco Networking Academy", es: "Insignia Introducción a la ciberseguridad, Cisco Networking Academy", zh: "网络安全入门徽章，思科网络学院" },
  "Badge Sécurité des terminaux, Cisco Networking Academy": { en: "Endpoint security badge, Cisco Networking Academy", es: "Insignia Seguridad de terminales, Cisco Networking Academy", zh: "终端安全徽章，思科网络学院" },
  "Badge Introduction à la science des données, Cisco Networking Academy": { en: "Introduction to data science badge, Cisco Networking Academy", es: "Insignia Introducción a la ciencia de datos, Cisco Networking Academy", zh: "数据科学入门徽章，思科网络学院" },
  "Certificat Élaboration et mise en œuvre de politiques et procédures, ONUDC": { en: "Developing and implementing policies and procedures certificate, UNODC", es: "Certificado de elaboración y aplicación de políticas y procedimientos, UNODC", zh: "政策与流程制定和实施证书，联合国毒品和犯罪问题办公室" },
  "CERT_08 · ONUDC": { en: "CERT_08 · UNODC", es: "CERT_08 · UNODC", zh: "CERT_08 · UNODC" },

  // ---- Contact et pied de page ----
  "07 // CONTACT": { en: "07 // CONTACT", es: "07 // CONTACTO", zh: "07 // 联系" },
  "Construisons quelque chose qui bouge.": { en: "Let's build something that moves.", es: "Construyamos algo que se mueva.", zh: "一起打造会动的东西。" },
  "CV (PDF) ↗": { en: "Résumé (PDF) ↗", es: "CV (PDF) ↗", zh: "简历（PDF）↗" },
  "SYS.OK · tous les axes opérationnels": { en: "SYS.OK · all axes operational", es: "SYS.OK · todos los ejes operativos", zh: "SYS.OK · 所有轴运行正常" },
  "Portrait de Christoph Tchonang": { en: "Portrait of Christoph Tchonang", es: "Retrato de Christoph Tchonang", zh: "Christoph Tchonang 的肖像" },
  "Cellule robotisée avec un bras FANUC ER-4iA, un plateau de macarons et une boîte": { en: "Robotic cell with a FANUC ER-4iA arm, a tray of macarons and a box", es: "Célula robotizada con un brazo FANUC ER-4iA, una bandeja de macarons y una caja", zh: "配备 FANUC ER-4iA 机械臂、马卡龙托盘和包装盒的机器人工作站" },
  "Plateau d'imprimante 3D avec des pièces noires imprimées": { en: "3D printer bed with printed black parts", es: "Cama de impresora 3D con piezas negras impresas", zh: "3D 打印机平台上打印好的黑色零件" },
  "Cobots Niryo Ned2, convoyeurs et pièces de couleur à trier": { en: "Niryo Ned2 cobots, conveyors and colored parts to sort", es: "Cobots Niryo Ned2, cintas transportadoras y piezas de colores para clasificar", zh: "Niryo Ned2 协作机器人、传送带和待分拣的彩色零件" },
  "Christoph à son poste de programmation, devant un robot mobile": { en: "Christoph at his programming station, in front of a mobile robot", es: "Christoph en su puesto de programación, frente a un robot móvil", zh: "Christoph 在编程工位，面前是一台移动机器人" },
  "Christoph et trois camarades sur le plateau robotique": { en: "Christoph and three classmates on the robotics platform", es: "Christoph y tres compañeros en la plataforma de robótica", zh: "Christoph 和三位同学在机器人实训平台" }
};

// ---------------------------------------------------------
// Le moteur : il mémorise le texte français d'origine, puis
// remplace chaque texte par sa traduction quand on change de langue.
// ---------------------------------------------------------
const norm = (s) => s.replace(/\s+/g, " ").trim();
const SKIP = "script, style, .reticle__label, .lang";
const ATTRS = ["alt", "aria-label", "title"];
const textNodes = [];
const attrNodes = [];
const meta = document.querySelector('meta[name="description"]');
const original = { title: document.title, meta: meta ? meta.content : "" };

function collect() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.parentElement && !n.parentElement.closest(SKIP) && norm(n.nodeValue) && T[norm(n.nodeValue)]) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT
  });
  for (let n = walker.nextNode(); n; n = walker.nextNode()) textNodes.push({ node: n, fr: n.nodeValue });
  document.querySelectorAll("[alt],[aria-label],[title]").forEach((el) => {
    if (el.closest(".lang")) return;
    ATTRS.forEach((a) => { const v = el.getAttribute(a); if (v && T[norm(v)]) attrNodes.push({ el, a, fr: v }); });
  });
}

const tr = (fr, lang) => {
  if (lang === "fr") return fr;
  const e = T[norm(fr)];
  if (!e || !e[lang]) return fr;
  const lead = fr.match(/^\s*/)[0], tail = fr.match(/\s*$/)[0];
  return lead + e[lang] + tail;
};

function loadChineseFont() {
  if (document.getElementById("font-zh")) return;
  const l = document.createElement("link");
  l.id = "font-zh"; l.rel = "stylesheet";
  l.href = "https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700&display=swap";
  document.head.appendChild(l);
}

function setLang(lang) {
  if (!LANGS.includes(lang)) lang = "fr";
  textNodes.forEach((t) => { t.node.nodeValue = tr(t.fr, lang); });
  attrNodes.forEach((t) => { t.el.setAttribute(t.a, tr(t.fr, lang)); });
  document.title = tr(original.title, lang);
  if (meta) meta.content = tr(original.meta, lang);
  document.documentElement.lang = HTML_LANG[lang];
  if (lang === "zh") loadChineseFont();
  document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  const group = document.querySelector(".lang");
  if (group) group.setAttribute("aria-label", tr("Langue", lang));
  try { localStorage.setItem("lang", lang); } catch (e) { /* stockage indisponible : on ignore */ }
  if (window.ScrollTrigger) window.ScrollTrigger.refresh(); // les textes changent de longueur
}

function initialLang() {
  const q = new URLSearchParams(location.search).get("lang");
  if (q && LANGS.includes(q)) return q;
  try { const s = localStorage.getItem("lang"); if (s && LANGS.includes(s)) return s; } catch (e) { /* ignore */ }
  const nav = (navigator.languages || [navigator.language || "fr"]).map((l) => l.slice(0, 2).toLowerCase());
  return nav.find((l) => LANGS.includes(l)) || "fr";
}

collect();
document.querySelectorAll(".lang button").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));
setLang(initialLang());
