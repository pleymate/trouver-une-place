export type Language = "fr" | "en" | "zh" | "ru" | "es" | "pt"

export const translations = {
  fr: {
    header: {
      title: "Trouver une place",
      subtitle: "(à Paris)",
    },
    addressSearch: {
      placeholder: "Chercher une adresse",
      selectedAddress: "Adresse sélectionnée",
      recenter: "Recentrer",
      clear: "Effacer",
    },
    map: {
      loading: "Chargement de la carte de stationnement...",
      description: "Découvrez les zones de stationnement à Paris avec notre carte interactive. Explorez les emplacements de parking par catégorie (gratuit, payant, électrique, livraison, deux-roues, handicap) et identifiez les quartiers avec le plus de places disponibles. Planifiez votre stationnement à Paris en visualisant la répartition des places de parking dans chaque arrondissement et maximisez vos chances de trouver une place rapidement.",
      filterByCategory: "Filtrer par catégorie",
      car: "Gratuit",
      motorcycle: "Deux-roues",
      delivery: "Livraison",
      electric: "Électrique",
      paid: "Payant",
      paidTooltip: "Payant du lundi au samedi, de 9h à 20h, avec une durée maximale de stationnement de 6 heures consécutives pour les visiteurs. Gratuit le reste du temps.",
      handicap: "Handicap",
      statistics: "Statistiques",
      selected: "Sélectionnées",
      visible: "Visibles",
      total: "Total",
      free: "Gratuites",
      deliveryStats: "Livraison",
      motorcycleStats: "Deux-roues",
      electricStats: "Électriques",
      handicapStats: "Handicapées",
      paidMixed: "Payantes mixtes",
      more: "Plus",
      less: "Moins",
      parkingStructure: {
        totalPlaces: "Places totales",
        entryAddress: "Adresse entrée",
      },
      faqButton: "Questions fréquentes",
      importantLabel: "Important",
      mapDisclaimer: "Cette carte montre le nombre de places de parking dans chaque zone, pas leur disponibilité en temps réel. Les places peuvent être occupées même si elles apparaissent sur la carte.",
    },
    faq: {
      title: "Questions fréquentes",
      subtitle: "Trouvez des réponses aux questions les plus courantes sur le stationnement à Paris",
      importantLabel: "Important",
      importantText: "Cette carte montre le nombre de places de parking dans chaque zone de Paris, qu'elles soient occupées ou libres. Elle n'affiche PAS les places disponibles en temps réel. Les places peuvent être occupées par d'autres véhicules même si elles apparaissent sur cette carte.",
      sourceLabel: "Source",
      needHelpTitle: "Besoin d'aide supplémentaire ?",
      needHelpText: "Consultez notre carte interactive de stationnement pour trouver une place de parking à Paris.",
      officialSourceText: "Les informations de cette FAQ sont basées sur les données officielles de la Ville de Paris. Pour les informations les plus à jour, consultez le",
      officialSourceLink: "site officiel de la Ville de Paris",
      items: [
        {
          question: "Comment fonctionne cette carte de stationnement ?",
          answer: "Cette carte interactive montre le nombre total de places de parking dans chaque zone de Paris, qu'elles soient occupées ou libres. Elle n'affiche PAS les places disponibles en temps réel. Les places peuvent être occupées par d'autres véhicules même si elles apparaissent sur cette carte. Utilisez cette carte pour identifier les zones avec le plus de places de stationnement et maximiser vos chances de trouver une place.",
          source: null
        },
        {
          question: "Les données sont-elles mises à jour en temps réel ?",
          answer: "Non, cette carte n'affiche pas la disponibilité en temps réel. Elle montre le nombre total de places de parking dans chaque zone selon les données officielles de la Ville de Paris. Les données proviennent du portail Open Data de Paris et sont mises à jour régulièrement, mais pas en temps réel. Une place peut être occupée même si elle apparaît sur la carte.",
          source: { text: "Portail Open Data de Paris", url: "https://opendata.paris.fr" }
        },
        {
          question: "Comment trouver une place de parking gratuite à Paris ?",
          answer: "Utilisez le filtre 'Gratuit' sur notre carte pour voir les zones de stationnement gratuit. Notez que le stationnement est généralement gratuit le dimanche et les jours fériés dans les zones payantes. Certaines zones peuvent être gratuites en dehors des heures de pointe (généralement après 20h et avant 9h). Consultez toujours les panneaux de signalisation sur place pour confirmer les horaires et restrictions.",
          source: { text: "Règlementation du stationnement - Ville de Paris", url: "https://www.paris.fr/pages/stationnement-123" }
        },
        {
          question: "Quels sont les horaires du stationnement payant à Paris ?",
          answer: "Le stationnement payant à Paris fonctionne généralement du lundi au samedi, de 9h à 20h, avec une durée maximale de 6 heures consécutives pour les visiteurs. Le stationnement est gratuit le dimanche, les jours fériés, et en dehors de ces horaires. Les tarifs varient selon les zones. Consultez les panneaux de signalisation sur place pour les horaires et tarifs spécifiques de chaque zone.",
          source: { text: "Stationnement payant - Ville de Paris", url: "https://www.paris.fr/pages/stationnement-payant-124" }
        },
        {
          question: "Où puis-je me garer avec un véhicule électrique à Paris ?",
          answer: "Paris dispose de nombreuses places de stationnement réservées aux véhicules électriques, souvent équipées de bornes de recharge. Utilisez le filtre 'Électrique' sur notre carte pour localiser ces places. Certaines places de stationnement électrique sont gratuites pour encourager l'utilisation de véhicules propres. Vous devez posséder un véhicule électrique ou hybride rechargeable pour utiliser ces emplacements.",
          source: { text: "Stationnement pour véhicules électriques - Ville de Paris", url: "https://www.paris.fr/pages/stationnement-pour-vehicules-electriques-125" }
        },
        {
          question: "Comment éviter les amendes de stationnement à Paris ?",
          answer: "Pour éviter les amendes : respectez les horaires de stationnement payant, vérifiez les restrictions spécifiques (livraison, handicap, deux-roues), ne vous garez pas sur les passages piétons, les arrêts de bus, ou dans les zones interdites, utilisez un disque de stationnement dans les zones bleues, et consultez toujours les panneaux de signalisation sur place. Les amendes peuvent aller de 17€ à 135€ selon l'infraction.",
          source: { text: "Contraventions de stationnement - Ville de Paris", url: "https://www.paris.fr/pages/contraventions-de-stationnement-126" }
        },
        {
          question: "Qu'est-ce qu'une zone bleue à Paris ?",
          answer: "Les zones bleues sont des zones de stationnement réglementé où vous devez utiliser un disque de stationnement (disque de stationnement). Le stationnement est généralement limité à 1h30 ou 2h maximum. Ces zones sont indiquées par des panneaux bleus avec un 'P' blanc. Le disque de stationnement doit être réglé à l'heure d'arrivée et placé bien visible sur le tableau de bord. Le non-respect peut entraîner une amende.",
          source: { text: "Zones bleues - Stationnement réglementé - Ville de Paris", url: "https://www.paris.fr/pages/zones-bleues-stationnement-reglemente-127" }
        },
        {
          question: "Où trouver un parking pour personnes handicapées à Paris ?",
          answer: "Les places de parking réservées aux personnes handicapées sont indiquées sur notre carte avec le filtre 'Handicap'. Ces places nécessitent une carte de stationnement pour personnes handicapées (Carte Mobilité Inclusion - CMI) délivrée par la MDPH. Ces places sont gratuites et sans limitation de durée. Il est strictement interdit de se garer sur ces places sans la carte appropriée, sous peine d'amende.",
          source: { text: "Stationnement pour personnes handicapées - Ville de Paris", url: "https://www.paris.fr/pages/stationnement-pour-personnes-handicapees-128" }
        },
        {
          question: "Puis-je me garer gratuitement le dimanche à Paris ?",
          answer: "Oui, le stationnement est généralement gratuit le dimanche à Paris dans les zones de stationnement payant, ainsi que les jours fériés. Cependant, certaines zones peuvent avoir des restrictions spécifiques (zones de livraison, zones réservées, etc.). Consultez toujours les panneaux de signalisation sur place pour confirmer. Les places de stationnement réservées (handicap, livraison, deux-roues) restent réglementées même le dimanche.",
          source: { text: "Règlementation du stationnement - Ville de Paris", url: "https://www.paris.fr/pages/stationnement-123" }
        },
        {
          question: "Comment fonctionne le stationnement pour les deux-roues à Paris ?",
          answer: "Paris dispose de nombreuses places de stationnement spécifiques pour les deux-roues (motos, scooters). Utilisez le filtre 'Deux-roues' sur notre carte pour les localiser. Ces places sont généralement gratuites mais peuvent avoir des restrictions de durée. Certaines zones peuvent être réservées exclusivement aux deux-roues. Respectez toujours les marquages au sol et les panneaux de signalisation.",
          source: { text: "Stationnement deux-roues - Ville de Paris", url: "https://www.paris.fr/pages/stationnement-deux-roues-129" }
        },
        {
          question: "Quelles sont les zones de livraison à Paris ?",
          answer: "Les zones de livraison sont réservées aux véhicules de livraison pendant certaines heures (généralement en matinée). Utilisez le filtre 'Livraison' sur notre carte pour identifier ces zones. En dehors des heures de livraison, ces places peuvent être utilisées par les autres véhicules selon les restrictions indiquées. Le non-respect des restrictions de livraison peut entraîner une amende et l'immobilisation du véhicule.",
          source: { text: "Zones de livraison - Ville de Paris", url: "https://www.paris.fr/pages/zones-de-livraison-130" }
        },
        {
          question: "Comment payer le stationnement à Paris ?",
          answer: "Le stationnement payant à Paris peut être réglé via plusieurs méthodes : horodateurs sur place (espèces, carte bancaire), application mobile PayByPhone, ou via le site web de la Ville de Paris. Les tarifs varient selon les zones (de 1,20€ à 4€ de l'heure). La durée maximale est généralement de 6 heures consécutives pour les visiteurs. Consultez les panneaux sur place pour les méthodes de paiement acceptées.",
          source: { text: "Paiement du stationnement - Ville de Paris", url: "https://www.paris.fr/pages/paiement-du-stationnement-131" }
        }
      ]
    },
    footer: {
      madeWith: "Fait avec",
      inParis: "à Paris, France",
      poweredBy: "Alimenté par les données ouvertes de Paris",
      copyright: "Trouver une place - Guide et carte de stationnement à Paris",
      datasetDate: "Données de stationnement mises à jour le",
    },
  },
  en: {
    header: {
      title: "Trouver une place",
      subtitle: "(in Paris)",
    },
    addressSearch: {
      placeholder: "Search for an address",
      selectedAddress: "Selected address",
      recenter: "Recenter",
      clear: "Clear",
    },
    map: {
      loading: "Loading map...",
      description: "Discover parking zones in Paris with our interactive map. Explore parking locations by category (free, paid, electric, delivery, two-wheelers, handicap) and identify neighborhoods with the most available spaces. Plan your parking in Paris by visualizing the distribution of parking spaces in each district and maximize your chances of finding a spot quickly.",
      filterByCategory: "Filter by category",
      car: "Free of charge",
      motorcycle: "Motorcycle",
      delivery: "Delivery",
      electric: "Electric",
      paid: "Paid",
      paidTooltip: "Paid Monday to Saturday, from 9am to 8pm, with a maximum parking duration of 6 consecutive hours for visitors. Free the rest of the time.",
      handicap: "Handicap",
      statistics: "Statistics",
      selected: "Selected",
      visible: "Visible",
      total: "Total",
      free: "Free",
      deliveryStats: "Delivery",
      motorcycleStats: "Motorcycle",
      electricStats: "Electric",
      handicapStats: "Handicap",
      paidMixed: "Paid mixed",
      more: "More",
      less: "Less",
      parkingStructure: {
        totalPlaces: "Total places",
        entryAddress: "Entry address",
      },
      faqButton: "Frequently Asked Questions",
      importantLabel: "Important",
      mapDisclaimer: "This map shows the number of parking spaces in each area, not their real-time availability. Spaces may be occupied even if they appear on the map.",
    },
    faq: {
      title: "Frequently Asked Questions",
      subtitle: "Find answers to the most common questions about parking in Paris",
      importantLabel: "Important",
      importantText: "This map shows the number of parking spaces in each area of Paris, whether occupied or free. It does NOT display real-time available parking spots. Spaces may be occupied by other vehicles even if they appear on this map.",
      sourceLabel: "Source",
      needHelpTitle: "Need additional help?",
      needHelpText: "Check out our interactive parking map to find a parking spot in Paris.",
      officialSourceText: "The information in this FAQ is based on official data from the City of Paris. For the most up-to-date information, visit the",
      officialSourceLink: "official City of Paris website",
      items: [
        {
          question: "How does this parking map work?",
          answer: "This interactive map shows the total number of parking spaces in each area of Paris, whether occupied or free. It does NOT display real-time available parking spots. Spaces may be occupied by other vehicles even if they appear on this map. Use this map to identify areas with the most parking spaces and maximize your chances of finding a spot.",
          source: null
        },
        {
          question: "Is the data updated in real-time?",
          answer: "No, this map does not display real-time availability. It shows the total number of parking spaces in each area according to official data from the City of Paris. Data comes from the Paris Open Data portal and is updated regularly, but not in real-time. A space may be occupied even if it appears on the map.",
          source: { text: "Paris Open Data Portal", url: "https://opendata.paris.fr" }
        },
        {
          question: "How to find free parking in Paris?",
          answer: "Use the 'Free' filter on our map to see free parking zones. Note that parking is generally free on Sundays and holidays in paid zones. Some zones may be free outside peak hours (usually after 8pm and before 9am). Always check the signs on site to confirm hours and restrictions.",
          source: { text: "Parking Regulations - City of Paris", url: "https://www.paris.fr/pages/stationnement-123" }
        },
        {
          question: "What are the paid parking hours in Paris?",
          answer: "Paid parking in Paris generally operates Monday to Saturday, from 9am to 8pm, with a maximum duration of 6 consecutive hours for visitors. Parking is free on Sundays, holidays, and outside these hours. Rates vary by zone. Check the signs on site for specific hours and rates for each zone.",
          source: { text: "Paid Parking - City of Paris", url: "https://www.paris.fr/pages/stationnement-payant-124" }
        },
        {
          question: "Where can I park with an electric vehicle in Paris?",
          answer: "Paris has many parking spaces reserved for electric vehicles, often equipped with charging stations. Use the 'Electric' filter on our map to locate these spaces. Some electric parking spaces are free to encourage the use of clean vehicles. You must own an electric or plug-in hybrid vehicle to use these spaces.",
          source: { text: "Electric Vehicle Parking - City of Paris", url: "https://www.paris.fr/pages/stationnement-pour-vehicules-electriques-125" }
        },
        {
          question: "How to avoid parking fines in Paris?",
          answer: "To avoid fines: respect paid parking hours, check specific restrictions (delivery, handicap, two-wheelers), do not park on crosswalks, bus stops, or in prohibited zones, use a parking disc in blue zones, and always check the signs on site. Fines can range from €17 to €135 depending on the offense.",
          source: { text: "Parking Violations - City of Paris", url: "https://www.paris.fr/pages/contraventions-de-stationnement-126" }
        },
        {
          question: "What is a blue zone in Paris?",
          answer: "Blue zones are regulated parking areas where you must use a parking disc. Parking is generally limited to 1.5 or 2 hours maximum. These zones are indicated by blue signs with a white 'P'. The parking disc must be set to the arrival time and placed visibly on the dashboard. Non-compliance can result in a fine.",
          source: { text: "Blue Zones - Regulated Parking - City of Paris", url: "https://www.paris.fr/pages/zones-bleues-stationnement-reglemente-127" }
        },
        {
          question: "Where to find handicap parking in Paris?",
          answer: "Handicap parking spaces are indicated on our map with the 'Handicap' filter. These spaces require a handicap parking card (Carte Mobilité Inclusion - CMI) issued by the MDPH. These spaces are free and without time limit. It is strictly forbidden to park in these spaces without the appropriate card, under penalty of fine.",
          source: { text: "Handicap Parking - City of Paris", url: "https://www.paris.fr/pages/stationnement-pour-personnes-handicapees-128" }
        },
        {
          question: "Can I park for free on Sunday in Paris?",
          answer: "Yes, parking is generally free on Sunday in Paris in paid parking zones, as well as on holidays. However, some zones may have specific restrictions (delivery zones, reserved zones, etc.). Always check the signs on site to confirm. Reserved parking spaces (handicap, delivery, two-wheelers) remain regulated even on Sunday.",
          source: { text: "Parking Regulations - City of Paris", url: "https://www.paris.fr/pages/stationnement-123" }
        },
        {
          question: "How does parking work for two-wheelers in Paris?",
          answer: "Paris has many specific parking spaces for two-wheelers (motorcycles, scooters). Use the 'Two-wheelers' filter on our map to locate them. These spaces are generally free but may have duration restrictions. Some zones may be reserved exclusively for two-wheelers. Always respect ground markings and signs.",
          source: { text: "Two-Wheeler Parking - City of Paris", url: "https://www.paris.fr/pages/stationnement-deux-roues-129" }
        },
        {
          question: "What are delivery zones in Paris?",
          answer: "Delivery zones are reserved for delivery vehicles during certain hours (usually in the morning). Use the 'Delivery' filter on our map to identify these zones. Outside delivery hours, these spaces may be used by other vehicles according to indicated restrictions. Non-compliance with delivery restrictions can result in a fine and vehicle immobilization.",
          source: { text: "Delivery Zones - City of Paris", url: "https://www.paris.fr/pages/zones-de-livraison-130" }
        },
        {
          question: "How to pay for parking in Paris?",
          answer: "Paid parking in Paris can be paid via several methods: on-site parking meters (cash, bank card), PayByPhone mobile app, or via the City of Paris website. Rates vary by zone (from €1.20 to €4 per hour). The maximum duration is generally 6 consecutive hours for visitors. Check the signs on site for accepted payment methods.",
          source: { text: "Parking Payment - City of Paris", url: "https://www.paris.fr/pages/paiement-du-stationnement-131" }
        }
      ]
    },
    footer: {
      madeWith: "Made with",
      inParis: "in Paris, France",
      poweredBy: "Powered by Paris open data",
      copyright: "Trouver une place",
      datasetDate: "Data updated on",
    },
  },
  zh: {
    header: {
      title: "Trouver une place",
      subtitle: "（在巴黎）",
    },
    addressSearch: {
      placeholder: "搜索地址",
      selectedAddress: "已选地址",
      recenter: "重新居中",
      clear: "清除",
    },
    map: {
      loading: "加载地图...",
      description: "通过我们的交互式地图探索巴黎的停车区域。按类别（免费、付费、电动、配送、两轮车、残疾人）浏览停车位置，识别可用停车位最多的街区。通过可视化每个区的停车位分布来规划您在巴黎的停车，快速提高找到停车位的机会。",
      filterByCategory: "按类别筛选",
      car: "免费",
      motorcycle: "摩托车",
      delivery: "配送",
      electric: "电动",
      paid: "付费",
      paidTooltip: "周一至周六，上午9点至晚上8点付费，访客连续停车时间最长为6小时。其余时间免费。",
      handicap: "残疾人",
      statistics: "统计",
      selected: "已选择",
      visible: "可见",
      total: "总计",
      free: "免费",
      deliveryStats: "配送",
      motorcycleStats: "摩托车",
      electricStats: "电动",
      handicapStats: "残疾人",
      paidMixed: "混合付费",
      more: "更多",
      less: "更少",
      parkingStructure: {
        totalPlaces: "总车位",
        entryAddress: "入口地址",
      },
      faqButton: "常见问题",
      importantLabel: "重要",
      mapDisclaimer: "此地图显示每个区域的停车位数量，而非实时可用性。即使在地图上显示，停车位也可能被占用。",
    },
    faq: {
      title: "常见问题",
      subtitle: "查找关于巴黎停车最常见问题的答案",
      importantLabel: "重要",
      importantText: "此地图显示巴黎每个区域的停车位数量，无论是否被占用。它不显示实时可用的停车位。即使在地图上显示，停车位也可能被其他车辆占用。",
      sourceLabel: "来源",
      needHelpTitle: "需要更多帮助？",
      needHelpText: "查看我们的交互式停车地图，在巴黎找到停车位。",
      officialSourceText: "此常见问题解答中的信息基于巴黎市的官方数据。要获取最新信息，请访问",
      officialSourceLink: "巴黎市官方网站",
      items: [
        { question: "这张停车地图如何工作？", answer: "此交互式地图显示巴黎每个区域的总停车位数量，无论是否被占用。它不显示实时可用的停车位。即使在地图上显示，停车位也可能被其他车辆占用。使用此地图识别停车位最多的区域，最大化找到停车位的机会。", source: null },
        { question: "数据是否实时更新？", answer: "不，此地图不显示实时可用性。它根据巴黎市的官方数据显示每个区域的总停车位数量。数据来自巴黎开放数据门户，定期更新，但不是实时的。即使在地图上显示，停车位也可能被占用。", source: { text: "巴黎开放数据门户", url: "https://opendata.paris.fr" } },
        { question: "如何在巴黎找到免费停车位？", answer: "使用我们地图上的'免费'过滤器查看免费停车区。请注意，付费区通常在周日和节假日免费。某些区域可能在非高峰时段免费（通常在晚上8点后和早上9点前）。始终在现场查看标志以确认时间和限制。", source: { text: "停车规定 - 巴黎市", url: "https://www.paris.fr/pages/stationnement-123" } },
        { question: "巴黎付费停车的营业时间是什么？", answer: "巴黎的付费停车通常从周一到周六，上午9点到晚上8点，游客最长连续停车时间为6小时。周日、节假日和这些时间之外免费。费率因区域而异。在现场查看标志以了解每个区域的具体时间和费率。", source: { text: "付费停车 - 巴黎市", url: "https://www.paris.fr/pages/stationnement-payant-124" } },
        { question: "我可以在巴黎哪里停放电动汽车？", answer: "巴黎有许多为电动汽车保留的停车位，通常配备充电站。使用我们地图上的'电动'过滤器定位这些停车位。某些电动停车位免费，以鼓励使用清洁车辆。您必须拥有电动或插电式混合动力车辆才能使用这些停车位。", source: { text: "电动汽车停车 - 巴黎市", url: "https://www.paris.fr/pages/stationnement-pour-vehicules-electriques-125" } },
        { question: "如何避免在巴黎收到停车罚单？", answer: "为避免罚单：遵守付费停车时间，检查特定限制（送货、残疾人、两轮车），不要在人行横道、公交车站或禁止区域停车，在蓝色区域使用停车盘，并始终在现场查看标志。根据违规情况，罚单可能从17欧元到135欧元不等。", source: { text: "停车违规 - 巴黎市", url: "https://www.paris.fr/pages/contraventions-de-stationnement-126" } },
        { question: "什么是巴黎的蓝色区域？", answer: "蓝色区域是受管制的停车区，您必须使用停车盘。停车通常限制为最多1.5或2小时。这些区域由带有白色'P'的蓝色标志指示。停车盘必须设置为到达时间并放在仪表板上明显可见。不遵守可能导致罚款。", source: { text: "蓝色区域 - 受管制停车 - 巴黎市", url: "https://www.paris.fr/pages/zones-bleues-stationnement-reglemente-127" } },
        { question: "在巴黎哪里可以找到残疾人停车位？", answer: "残疾人停车位在我们地图上用'残疾人'过滤器指示。这些停车位需要由MDPH颁发的残疾人停车卡（行动包容卡 - CMI）。这些停车位免费且无时间限制。严禁在没有适当卡的情况下在这些停车位停车，否则将面临罚款。", source: { text: "残疾人停车 - 巴黎市", url: "https://www.paris.fr/pages/stationnement-pour-personnes-handicapees-128" } },
        { question: "我可以在巴黎周日免费停车吗？", answer: "是的，在巴黎的付费停车区，周日通常免费，节假日也是如此。但是，某些区域可能有特定限制（送货区、保留区等）。始终在现场查看标志以确认。保留的停车位（残疾人、送货、两轮车）即使在周日也仍然受管制。", source: { text: "停车规定 - 巴黎市", url: "https://www.paris.fr/pages/stationnement-123" } },
        { question: "两轮车在巴黎的停车如何工作？", answer: "巴黎有许多专门为两轮车（摩托车、踏板车）设置的停车位。使用我们地图上的'两轮车'过滤器定位它们。这些停车位通常免费但可能有时间限制。某些区域可能专门为两轮车保留。始终遵守地面标记和标志。", source: { text: "两轮车停车 - 巴黎市", url: "https://www.paris.fr/pages/stationnement-deux-roues-129" } },
        { question: "巴黎的送货区是什么？", answer: "送货区在特定时间（通常在早上）为送货车辆保留。使用我们地图上的'送货'过滤器识别这些区域。在送货时间之外，这些停车位可能根据指示的限制被其他车辆使用。不遵守送货限制可能导致罚款和车辆扣押。", source: { text: "送货区 - 巴黎市", url: "https://www.paris.fr/pages/zones-de-livraison-130" } },
        { question: "如何在巴黎支付停车费？", answer: "巴黎的付费停车可以通过多种方式支付：现场停车计时器（现金、银行卡）、PayByPhone移动应用程序，或通过巴黎市网站。费率因区域而异（每小时1.20欧元至4欧元）。游客的最长持续时间通常为连续6小时。在现场查看标志以了解接受的付款方式。", source: { text: "停车付款 - 巴黎市", url: "https://www.paris.fr/pages/paiement-du-stationnement-131" } }
      ]
    },
    footer: {
      madeWith: "制作于",
      inParis: "法国巴黎",
      poweredBy: "由巴黎开放数据提供支持",
      copyright: "Trouver une place",
      datasetDate: "数据更新于",
    },
  },
  ru: {
    header: {
      title: "Trouver une place",
      subtitle: "(в Париже)",
    },
    addressSearch: {
      placeholder: "Поиск адреса",
      selectedAddress: "Выбранный адрес",
      recenter: "Центрировать",
      clear: "Очистить",
    },
    map: {
      loading: "Загрузка карты...",
      description: "Откройте для себя зоны парковки в Париже с помощью нашей интерактивной карты. Исследуйте места парковки по категориям (бесплатные, платные, электрические, доставка, двухколесные, для инвалидов) и определите районы с наибольшим количеством доступных мест. Спланируйте парковку в Париже, визуализируя распределение парковочных мест в каждом округе, и максимизируйте свои шансы быстро найти место.",
      filterByCategory: "Фильтр по категории",
      car: "Бесплатно",
      motorcycle: "Мотоцикл",
      delivery: "Доставка",
      electric: "Электрический",
      paid: "Платный",
      paidTooltip: "Платно с понедельника по субботу, с 9:00 до 20:00, с максимальной продолжительностью парковки 6 часов подряд для посетителей. В остальное время бесплатно.",
      handicap: "Инвалидность",
      statistics: "Статистика",
      selected: "Выбрано",
      visible: "Видимые",
      total: "Всего",
      free: "Бесплатные",
      deliveryStats: "Доставка",
      motorcycleStats: "Мотоцикл",
      electricStats: "Электрические",
      handicapStats: "Инвалидность",
      paidMixed: "Смешанная плата",
      more: "Больше",
      less: "Меньше",
      parkingStructure: {
        totalPlaces: "Всего мест",
        entryAddress: "Адрес входа",
      },
      faqButton: "Часто задаваемые вопросы",
      importantLabel: "Важно",
      mapDisclaimer: "Эта карта показывает количество парковочных мест в каждом районе, а не их доступность в реальном времени. Места могут быть заняты, даже если они отображаются на карте.",
    },
    faq: {
      title: "Часто задаваемые вопросы",
      subtitle: "Найдите ответы на самые распространенные вопросы о парковке в Париже",
      importantLabel: "Важно",
      importantText: "Эта карта показывает количество парковочных мест в каждом районе Парижа, занятых или свободных. Она НЕ отображает доступные парковочные места в реальном времени. Места могут быть заняты другими транспортными средствами, даже если они отображаются на этой карте.",
      sourceLabel: "Источник",
      needHelpTitle: "Нужна дополнительная помощь?",
      needHelpText: "Проверьте нашу интерактивную карту парковки, чтобы найти место для парковки в Париже.",
      officialSourceText: "Информация в этом FAQ основана на официальных данных города Парижа. Для получения самой актуальной информации посетите",
      officialSourceLink: "официальный сайт города Парижа",
      items: [
        { question: "Как работает эта карта парковки?", answer: "Эта интерактивная карта показывает общее количество парковочных мест в каждом районе Парижа, занятых или свободных. Она НЕ отображает доступные парковочные места в реальном времени. Места могут быть заняты другими транспортными средствами, даже если они отображаются на этой карте. Используйте эту карту для определения районов с наибольшим количеством парковочных мест и максимизации ваших шансов найти место.", source: null },
        { question: "Обновляются ли данные в реальном времени?", answer: "Нет, эта карта не отображает доступность в реальном времени. Она показывает общее количество парковочных мест в каждом районе согласно официальным данным города Парижа. Данные поступают с портала открытых данных Парижа и обновляются регулярно, но не в реальном времени. Место может быть занято, даже если оно отображается на карте.", source: { text: "Портал открытых данных Парижа", url: "https://opendata.paris.fr" } },
        { question: "Как найти бесплатную парковку в Париже?", answer: "Используйте фильтр 'Бесплатно' на нашей карте, чтобы увидеть зоны бесплатной парковки. Обратите внимание, что парковка обычно бесплатна по воскресеньям и праздникам в платных зонах. Некоторые зоны могут быть бесплатными вне часов пик (обычно после 20:00 и до 9:00). Всегда проверяйте знаки на месте, чтобы подтвердить часы и ограничения.", source: { text: "Правила парковки - Город Париж", url: "https://www.paris.fr/pages/stationnement-123" } },
        { question: "Каковы часы платной парковки в Париже?", answer: "Платная парковка в Париже обычно работает с понедельника по субботу, с 9:00 до 20:00, с максимальной продолжительностью 6 часов подряд для посетителей. Парковка бесплатна по воскресеньям, праздникам и вне этих часов. Тарифы различаются по зонам. Проверьте знаки на месте для конкретных часов и тарифов каждой зоны.", source: { text: "Платная парковка - Город Париж", url: "https://www.paris.fr/pages/stationnement-payant-124" } },
        { question: "Где я могу припарковаться с электромобилем в Париже?", answer: "В Париже много парковочных мест, зарезервированных для электромобилей, часто оборудованных зарядными станциями. Используйте фильтр 'Электрический' на нашей карте, чтобы найти эти места. Некоторые парковочные места для электромобилей бесплатны для поощрения использования экологически чистых транспортных средств. Вы должны владеть электромобилем или подключаемым гибридом, чтобы использовать эти места.", source: { text: "Парковка для электромобилей - Город Париж", url: "https://www.paris.fr/pages/stationnement-pour-vehicules-electriques-125" } },
        { question: "Как избежать штрафов за парковку в Париже?", answer: "Чтобы избежать штрафов: соблюдайте часы платной парковки, проверяйте конкретные ограничения (доставка, инвалидность, двухколесные транспортные средства), не паркуйтесь на пешеходных переходах, автобусных остановках или в запрещенных зонах, используйте парковочный диск в синих зонах и всегда проверяйте знаки на месте. Штрафы могут варьироваться от 17 до 135 евро в зависимости от нарушения.", source: { text: "Нарушения парковки - Город Париж", url: "https://www.paris.fr/pages/contraventions-de-stationnement-126" } },
        { question: "Что такое синяя зона в Париже?", answer: "Синие зоны - это регулируемые парковочные зоны, где вы должны использовать парковочный диск. Парковка обычно ограничена максимум 1,5 или 2 часами. Эти зоны обозначены синими знаками с белой буквой 'P'. Парковочный диск должен быть установлен на время прибытия и размещен видимо на приборной панели. Несоблюдение может привести к штрафу.", source: { text: "Синие зоны - Регулируемая парковка - Город Париж", url: "https://www.paris.fr/pages/zones-bleues-stationnement-reglemente-127" } },
        { question: "Где найти парковку для инвалидов в Париже?", answer: "Парковочные места для инвалидов указаны на нашей карте с фильтром 'Инвалидность'. Эти места требуют карту парковки для инвалидов (Карта мобильности и инклюзии - CMI), выданную MDPH. Эти места бесплатны и без ограничения по времени. Строго запрещено парковаться на этих местах без соответствующей карты, под угрозой штрафа.", source: { text: "Парковка для инвалидов - Город Париж", url: "https://www.paris.fr/pages/stationnement-pour-personnes-handicapees-128" } },
        { question: "Могу ли я бесплатно припарковаться в воскресенье в Париже?", answer: "Да, парковка обычно бесплатна в воскресенье в Париже в зонах платной парковки, а также в праздничные дни. Однако некоторые зоны могут иметь конкретные ограничения (зоны доставки, зарезервированные зоны и т.д.). Всегда проверяйте знаки на месте для подтверждения. Зарезервированные парковочные места (инвалидность, доставка, двухколесные транспортные средства) остаются регулируемыми даже в воскресенье.", source: { text: "Правила парковки - Город Париж", url: "https://www.paris.fr/pages/stationnement-123" } },
        { question: "Как работает парковка для двухколесных транспортных средств в Париже?", answer: "В Париже много специальных парковочных мест для двухколесных транспортных средств (мотоциклов, скутеров). Используйте фильтр 'Мотоцикл' на нашей карте, чтобы найти их. Эти места обычно бесплатны, но могут иметь ограничения по времени. Некоторые зоны могут быть зарезервированы исключительно для двухколесных транспортных средств. Всегда соблюдайте разметку на земле и знаки.", source: { text: "Парковка двухколесных транспортных средств - Город Париж", url: "https://www.paris.fr/pages/stationnement-deux-roues-129" } },
        { question: "Каковы зоны доставки в Париже?", answer: "Зоны доставки зарезервированы для транспортных средств доставки в определенные часы (обычно утром). Используйте фильтр 'Доставка' на нашей карте, чтобы определить эти зоны. Вне часов доставки эти места могут использоваться другими транспортными средствами согласно указанным ограничениям. Несоблюдение ограничений доставки может привести к штрафу и иммобилизации транспортного средства.", source: { text: "Зоны доставки - Город Париж", url: "https://www.paris.fr/pages/zones-de-livraison-130" } },
        { question: "Как оплатить парковку в Париже?", answer: "Платная парковка в Париже может быть оплачена несколькими способами: паркоматы на месте (наличные, банковская карта), мобильное приложение PayByPhone или через веб-сайт города Парижа. Тарифы различаются по зонам (от 1,20 до 4 евро в час). Максимальная продолжительность обычно составляет 6 часов подряд для посетителей. Проверьте знаки на месте для принятых способов оплаты.", source: { text: "Оплата парковки - Город Париж", url: "https://www.paris.fr/pages/paiement-du-stationnement-131" } }
      ]
    },
    footer: {
      madeWith: "Сделано с",
      inParis: "в Париже, Франция",
      poweredBy: "При поддержке открытых данных Парижа",
      copyright: "Trouver une place",
      datasetDate: "Данные обновлены",
    },
  },
  es: {
    header: {
      title: "Trouver une place",
      subtitle: "(en París)",
    },
    addressSearch: {
      placeholder: "Buscar una dirección",
      selectedAddress: "Dirección seleccionada",
      recenter: "Recentrar",
      clear: "Limpiar",
    },
    map: {
      loading: "Cargando mapa...",
      description: "Descubra las zonas de aparcamiento en París con nuestro mapa interactivo. Explore las ubicaciones de aparcamiento por categoría (gratis, de pago, eléctrico, entrega, dos ruedas, discapacidad) e identifique los barrios con más plazas disponibles. Planifique su aparcamiento en París visualizando la distribución de plazas de aparcamiento en cada distrito y maximice sus posibilidades de encontrar una plaza rápidamente.",
      filterByCategory: "Filtrar por categoría",
      car: "Gratis",
      motorcycle: "Motocicleta",
      delivery: "Entrega",
      electric: "Eléctrico",
      paid: "De pago",
      paidTooltip: "De pago de lunes a sábado, de 9h a 20h, con una duración máxima de estacionamiento de 6 horas consecutivas para visitantes. Gratis el resto del tiempo.",
      handicap: "Discapacidad",
      statistics: "Estadísticas",
      selected: "Seleccionadas",
      visible: "Visibles",
      total: "Total",
      free: "Gratuitas",
      deliveryStats: "Entrega",
      motorcycleStats: "Motocicleta",
      electricStats: "Eléctricas",
      handicapStats: "Discapacidad",
      paidMixed: "Mixtas de pago",
      more: "Más",
      less: "Menos",
      parkingStructure: {
        totalPlaces: "Plazas totales",
        entryAddress: "Dirección de entrada",
      },
      faqButton: "Preguntas frecuentes",
      importantLabel: "Importante",
      mapDisclaimer: "Este mapa muestra el número de plazas de aparcamiento en cada zona, no su disponibilidad en tiempo real. Las plazas pueden estar ocupadas incluso si aparecen en el mapa.",
    },
    faq: {
      title: "Preguntas frecuentes",
      subtitle: "Encuentre respuestas a las preguntas más comunes sobre el estacionamiento en París",
      importantLabel: "Importante",
      importantText: "Este mapa muestra el número de plazas de aparcamiento en cada zona de París, ocupadas o libres. NO muestra las plazas disponibles en tiempo real. Las plazas pueden estar ocupadas por otros vehículos incluso si aparecen en este mapa.",
      sourceLabel: "Fuente",
      needHelpTitle: "¿Necesita ayuda adicional?",
      needHelpText: "Consulte nuestro mapa interactivo de estacionamiento para encontrar una plaza de aparcamiento en París.",
      officialSourceText: "La información en este FAQ se basa en datos oficiales de la Ciudad de París. Para la información más actualizada, visite el",
      officialSourceLink: "sitio web oficial de la Ciudad de París",
      items: [
        { question: "¿Cómo funciona este mapa de estacionamiento?", answer: "Este mapa interactivo muestra el número total de plazas de aparcamiento en cada zona de París, ocupadas o libres. NO muestra las plazas disponibles en tiempo real. Las plazas pueden estar ocupadas por otros vehículos incluso si aparecen en este mapa. Use este mapa para identificar las zonas con más plazas de aparcamiento y maximizar sus posibilidades de encontrar una plaza.", source: null },
        { question: "¿Se actualizan los datos en tiempo real?", answer: "No, este mapa no muestra la disponibilidad en tiempo real. Muestra el número total de plazas de aparcamiento en cada zona según los datos oficiales de la Ciudad de París. Los datos provienen del portal de Datos Abiertos de París y se actualizan regularmente, pero no en tiempo real. Una plaza puede estar ocupada incluso si aparece en el mapa.", source: { text: "Portal de Datos Abiertos de París", url: "https://opendata.paris.fr" } },
        { question: "¿Cómo encontrar aparcamiento gratuito en París?", answer: "Use el filtro 'Gratis' en nuestro mapa para ver las zonas de aparcamiento gratuito. Tenga en cuenta que el estacionamiento generalmente es gratuito los domingos y días festivos en las zonas de pago. Algunas zonas pueden ser gratuitas fuera de las horas punta (generalmente después de las 20h y antes de las 9h). Siempre consulte las señales en el lugar para confirmar los horarios y restricciones.", source: { text: "Regulación del estacionamiento - Ciudad de París", url: "https://www.paris.fr/pages/stationnement-123" } },
        { question: "¿Cuáles son los horarios de estacionamiento de pago en París?", answer: "El estacionamiento de pago en París generalmente funciona de lunes a sábado, de 9h a 20h, con una duración máxima de 6 horas consecutivas para visitantes. El estacionamiento es gratuito los domingos, días festivos y fuera de estos horarios. Las tarifas varían según las zonas. Consulte las señales en el lugar para los horarios y tarifas específicas de cada zona.", source: { text: "Estacionamiento de pago - Ciudad de París", url: "https://www.paris.fr/pages/stationnement-payant-124" } },
        { question: "¿Dónde puedo aparcar con un vehículo eléctrico en París?", answer: "París tiene muchas plazas de aparcamiento reservadas para vehículos eléctricos, a menudo equipadas con estaciones de carga. Use el filtro 'Eléctrico' en nuestro mapa para localizar estas plazas. Algunas plazas de aparcamiento eléctrico son gratuitas para fomentar el uso de vehículos limpios. Debe poseer un vehículo eléctrico o híbrido enchufable para usar estos espacios.", source: { text: "Estacionamiento para vehículos eléctricos - Ciudad de París", url: "https://www.paris.fr/pages/stationnement-pour-vehicules-electriques-125" } },
        { question: "¿Cómo evitar multas de estacionamiento en París?", answer: "Para evitar multas: respete los horarios de estacionamiento de pago, verifique las restricciones específicas (entrega, discapacidad, dos ruedas), no se estacione en pasos de peatones, paradas de autobús o en zonas prohibidas, use un disco de estacionamiento en las zonas azules y siempre consulte las señales en el lugar. Las multas pueden ir de 17€ a 135€ según la infracción.", source: { text: "Infracciones de estacionamiento - Ciudad de París", url: "https://www.paris.fr/pages/contraventions-de-stationnement-126" } },
        { question: "¿Qué es una zona azul en París?", answer: "Las zonas azules son áreas de estacionamiento regulado donde debe usar un disco de estacionamiento. El estacionamiento generalmente está limitado a 1,5 o 2 horas máximo. Estas zonas están indicadas por señales azules con una 'P' blanca. El disco de estacionamiento debe ajustarse a la hora de llegada y colocarse visiblemente en el tablero. El incumplimiento puede resultar en una multa.", source: { text: "Zonas azules - Estacionamiento regulado - Ciudad de París", url: "https://www.paris.fr/pages/zones-bleues-stationnement-reglemente-127" } },
        { question: "¿Dónde encontrar aparcamiento para discapacitados en París?", answer: "Las plazas de aparcamiento reservadas para discapacitados se indican en nuestro mapa con el filtro 'Discapacidad'. Estas plazas requieren una tarjeta de estacionamiento para discapacitados (Carte Mobilité Inclusion - CMI) emitida por la MDPH. Estas plazas son gratuitas y sin límite de tiempo. Está estrictamente prohibido estacionarse en estas plazas sin la tarjeta apropiada, bajo pena de multa.", source: { text: "Estacionamiento para discapacitados - Ciudad de París", url: "https://www.paris.fr/pages/stationnement-pour-personnes-handicapees-128" } },
        { question: "¿Puedo aparcar gratis los domingos en París?", answer: "Sí, el estacionamiento generalmente es gratuito los domingos en París en las zonas de estacionamiento de pago, así como en días festivos. Sin embargo, algunas zonas pueden tener restricciones específicas (zonas de entrega, zonas reservadas, etc.). Siempre consulte las señales en el lugar para confirmar. Las plazas de estacionamiento reservadas (discapacidad, entrega, dos ruedas) permanecen reguladas incluso los domingos.", source: { text: "Regulación del estacionamiento - Ciudad de París", url: "https://www.paris.fr/pages/stationnement-123" } },
        { question: "¿Cómo funciona el estacionamiento para vehículos de dos ruedas en París?", answer: "París tiene muchas plazas de aparcamiento específicas para vehículos de dos ruedas (motocicletas, scooters). Use el filtro 'Motocicleta' en nuestro mapa para localizarlas. Estas plazas generalmente son gratuitas pero pueden tener restricciones de duración. Algunas zonas pueden estar reservadas exclusivamente para vehículos de dos ruedas. Siempre respete las marcas en el suelo y las señales.", source: { text: "Estacionamiento de dos ruedas - Ciudad de París", url: "https://www.paris.fr/pages/stationnement-deux-roues-129" } },
        { question: "¿Cuáles son las zonas de entrega en París?", answer: "Las zonas de entrega están reservadas para vehículos de entrega durante ciertas horas (generalmente por la mañana). Use el filtro 'Entrega' en nuestro mapa para identificar estas zonas. Fuera de las horas de entrega, estas plazas pueden ser utilizadas por otros vehículos según las restricciones indicadas. El incumplimiento de las restricciones de entrega puede resultar en una multa y la inmovilización del vehículo.", source: { text: "Zonas de entrega - Ciudad de París", url: "https://www.paris.fr/pages/zones-de-livraison-130" } },
        { question: "¿Cómo pagar el estacionamiento en París?", answer: "El estacionamiento de pago en París se puede pagar mediante varios métodos: parquímetros en el lugar (efectivo, tarjeta bancaria), aplicación móvil PayByPhone o a través del sitio web de la Ciudad de París. Las tarifas varían según las zonas (de 1,20€ a 4€ por hora). La duración máxima es generalmente de 6 horas consecutivas para visitantes. Consulte las señales en el lugar para los métodos de pago aceptados.", source: { text: "Pago del estacionamiento - Ciudad de París", url: "https://www.paris.fr/pages/paiement-du-stationnement-131" } }
      ]
    },
    footer: {
      madeWith: "Hecho con",
      inParis: "en París, Francia",
      poweredBy: "Alimentado por datos abiertos de París",
      copyright: "Trouver une place",
      datasetDate: "Datos actualizados el",
    },
  },
  pt: {
    header: {
      title: "Trouver une place",
      subtitle: "(em Paris)",
    },
    addressSearch: {
      placeholder: "Pesquisar um endereço",
      selectedAddress: "Endereço selecionado",
      recenter: "Recentrar",
      clear: "Limpar",
    },
    map: {
      loading: "Carregando mapa...",
      description: "Descubra as zonas de estacionamento em Paris com nosso mapa interativo. Explore os locais de estacionamento por categoria (grátis, pago, elétrico, entrega, duas rodas, deficiência) e identifique os bairros com mais vagas disponíveis. Planeje seu estacionamento em Paris visualizando a distribuição de vagas de estacionamento em cada distrito e maximize suas chances de encontrar uma vaga rapidamente.",
      filterByCategory: "Filtrar por categoria",
      car: "Grátis",
      motorcycle: "Motocicleta",
      delivery: "Entrega",
      electric: "Elétrico",
      paid: "Pago",
      paidTooltip: "Pago de segunda a sábado, das 9h às 20h, com duração máxima de estacionamento de 6 horas consecutivas para visitantes. Grátis no resto do tempo.",
      handicap: "Deficiência",
      statistics: "Estatísticas",
      selected: "Selecionadas",
      visible: "Visíveis",
      total: "Total",
      free: "Gratuitas",
      deliveryStats: "Entrega",
      motorcycleStats: "Motocicleta",
      electricStats: "Elétricas",
      handicapStats: "Deficiência",
      paidMixed: "Mistas pagas",
      more: "Mais",
      less: "Menos",
      parkingStructure: {
        totalPlaces: "Vagas totais",
        entryAddress: "Endereço de entrada",
      },
      faqButton: "Perguntas frequentes",
      importantLabel: "Importante",
      mapDisclaimer: "Este mapa mostra o número de vagas de estacionamento em cada área, não sua disponibilidade em tempo real. As vagas podem estar ocupadas mesmo que apareçam no mapa.",
    },
    faq: {
      title: "Perguntas frequentes",
      subtitle: "Encontre respostas para as perguntas mais comuns sobre estacionamento em Paris",
      importantLabel: "Importante",
      importantText: "Este mapa mostra o número de vagas de estacionamento em cada área de Paris, ocupadas ou livres. Ele NÃO exibe vagas disponíveis em tempo real. As vagas podem estar ocupadas por outros veículos mesmo que apareçam neste mapa.",
      sourceLabel: "Fonte",
      needHelpTitle: "Precisa de ajuda adicional?",
      needHelpText: "Consulte nosso mapa interativo de estacionamento para encontrar uma vaga de estacionamento em Paris.",
      officialSourceText: "As informações neste FAQ são baseadas em dados oficiais da Cidade de Paris. Para as informações mais atualizadas, visite o",
      officialSourceLink: "site oficial da Cidade de Paris",
      items: [
        { question: "Como funciona este mapa de estacionamento?", answer: "Este mapa interativo mostra o número total de vagas de estacionamento em cada área de Paris, ocupadas ou livres. Ele NÃO exibe vagas disponíveis em tempo real. As vagas podem estar ocupadas por outros veículos mesmo que apareçam neste mapa. Use este mapa para identificar áreas com mais vagas de estacionamento e maximizar suas chances de encontrar uma vaga.", source: null },
        { question: "Os dados são atualizados em tempo real?", answer: "Não, este mapa não exibe disponibilidade em tempo real. Ele mostra o número total de vagas de estacionamento em cada área de acordo com os dados oficiais da Cidade de Paris. Os dados vêm do portal de Dados Abertos de Paris e são atualizados regularmente, mas não em tempo real. Uma vaga pode estar ocupada mesmo que apareça no mapa.", source: { text: "Portal de Dados Abertos de Paris", url: "https://opendata.paris.fr" } },
        { question: "Como encontrar estacionamento gratuito em Paris?", answer: "Use o filtro 'Grátis' em nosso mapa para ver as zonas de estacionamento gratuito. Observe que o estacionamento geralmente é gratuito aos domingos e feriados nas zonas pagas. Algumas zonas podem ser gratuitas fora do horário de pico (geralmente após as 20h e antes das 9h). Sempre consulte as placas no local para confirmar horários e restrições.", source: { text: "Regulamentação do estacionamento - Cidade de Paris", url: "https://www.paris.fr/pages/stationnement-123" } },
        { question: "Quais são os horários de estacionamento pago em Paris?", answer: "O estacionamento pago em Paris geralmente funciona de segunda a sábado, das 9h às 20h, com duração máxima de 6 horas consecutivas para visitantes. O estacionamento é gratuito aos domingos, feriados e fora desses horários. As tarifas variam conforme as zonas. Consulte as placas no local para horários e tarifas específicas de cada zona.", source: { text: "Estacionamento pago - Cidade de Paris", url: "https://www.paris.fr/pages/stationnement-payant-124" } },
        { question: "Onde posso estacionar com um veículo elétrico em Paris?", answer: "Paris tem muitas vagas de estacionamento reservadas para veículos elétricos, frequentemente equipadas com estações de carregamento. Use o filtro 'Elétrico' em nosso mapa para localizar essas vagas. Algumas vagas de estacionamento elétrico são gratuitas para incentivar o uso de veículos limpos. Você deve possuir um veículo elétrico ou híbrido plug-in para usar esses espaços.", source: { text: "Estacionamento para veículos elétricos - Cidade de Paris", url: "https://www.paris.fr/pages/stationnement-pour-vehicules-electriques-125" } },
        { question: "Como evitar multas de estacionamento em Paris?", answer: "Para evitar multas: respeite os horários de estacionamento pago, verifique restrições específicas (entrega, deficiência, duas rodas), não estacione em passagens de pedestres, pontos de ônibus ou em zonas proibidas, use um disco de estacionamento nas zonas azuis e sempre consulte as placas no local. As multas podem variar de 17€ a 135€ dependendo da infração.", source: { text: "Infrações de estacionamento - Cidade de Paris", url: "https://www.paris.fr/pages/contraventions-de-stationnement-126" } },
        { question: "O que é uma zona azul em Paris?", answer: "As zonas azuis são áreas de estacionamento regulamentado onde você deve usar um disco de estacionamento. O estacionamento geralmente está limitado a 1,5 ou 2 horas no máximo. Essas zonas são indicadas por placas azuis com um 'P' branco. O disco de estacionamento deve ser ajustado para a hora de chegada e colocado visivelmente no painel. O não cumprimento pode resultar em multa.", source: { text: "Zonas azuis - Estacionamento regulamentado - Cidade de Paris", url: "https://www.paris.fr/pages/zones-bleues-stationnement-reglemente-127" } },
        { question: "Onde encontrar estacionamento para deficientes em Paris?", answer: "As vagas de estacionamento reservadas para deficientes são indicadas em nosso mapa com o filtro 'Deficiência'. Essas vagas requerem um cartão de estacionamento para deficientes (Carte Mobilité Inclusion - CMI) emitido pela MDPH. Essas vagas são gratuitas e sem limite de tempo. É estritamente proibido estacionar nessas vagas sem o cartão apropriado, sob pena de multa.", source: { text: "Estacionamento para deficientes - Cidade de Paris", url: "https://www.paris.fr/pages/stationnement-pour-personnes-handicapees-128" } },
        { question: "Posso estacionar gratuitamente aos domingos em Paris?", answer: "Sim, o estacionamento geralmente é gratuito aos domingos em Paris nas zonas de estacionamento pago, bem como em feriados. No entanto, algumas zonas podem ter restrições específicas (zonas de entrega, zonas reservadas, etc.). Sempre consulte as placas no local para confirmar. As vagas de estacionamento reservadas (deficiência, entrega, duas rodas) permanecem regulamentadas mesmo aos domingos.", source: { text: "Regulamentação do estacionamento - Cidade de Paris", url: "https://www.paris.fr/pages/stationnement-123" } },
        { question: "Como funciona o estacionamento para veículos de duas rodas em Paris?", answer: "Paris tem muitas vagas de estacionamento específicas para veículos de duas rodas (motocicletas, scooters). Use o filtro 'Motocicleta' em nosso mapa para localizá-las. Essas vagas geralmente são gratuitas, mas podem ter restrições de duração. Algumas zonas podem estar reservadas exclusivamente para veículos de duas rodas. Sempre respeite as marcações no solo e as placas.", source: { text: "Estacionamento de duas rodas - Cidade de Paris", url: "https://www.paris.fr/pages/stationnement-deux-roues-129" } },
        { question: "Quais são as zonas de entrega em Paris?", answer: "As zonas de entrega estão reservadas para veículos de entrega durante certas horas (geralmente pela manhã). Use o filtro 'Entrega' em nosso mapa para identificar essas zonas. Fora do horário de entrega, essas vagas podem ser usadas por outros veículos de acordo com as restrições indicadas. O não cumprimento das restrições de entrega pode resultar em multa e imobilização do veículo.", source: { text: "Zonas de entrega - Cidade de Paris", url: "https://www.paris.fr/pages/zones-de-livraison-130" } },
        { question: "Como pagar o estacionamento em Paris?", answer: "O estacionamento pago em Paris pode ser pago por vários métodos: parquímetros no local (dinheiro, cartão bancário), aplicativo móvel PayByPhone ou através do site da Cidade de Paris. As tarifas variam conforme as zonas (de 1,20€ a 4€ por hora). A duração máxima é geralmente de 6 horas consecutivas para visitantes. Consulte as placas no local para os métodos de pagamento aceitos.", source: { text: "Pagamento do estacionamento - Cidade de Paris", url: "https://www.paris.fr/pages/paiement-du-stationnement-131" } }
      ]
    },
    footer: {
      madeWith: "Feito com",
      inParis: "em Paris, França",
      poweredBy: "Alimentado por dados abertos de Paris",
      copyright: "Trouver une place",
      datasetDate: "Dados atualizados em",
    },
  },
} as const

export type Translations = typeof translations.fr

