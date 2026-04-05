const APP_DATA = {
  vocab: [
    { level: 1, vi: "yêu", zh: "爱", pinyin: "ài" },
    { level: 1, vi: "cha; bố", zh: "爸爸", pinyin: "bàba" },
    { level: 1, vi: "cốc; ly", zh: "杯子", pinyin: "bēizi" },
    { level: 1, vi: "Bắc Kinh", zh: "北京", pinyin: "Běijīng" },
    { level: 1, vi: "quyển; cuốn", zh: "本", pinyin: "běn" },
    { level: 1, vi: "món ăn; rau", zh: "菜", pinyin: "cài" },

    { level: 2, vi: "giúp đỡ", zh: "帮助", pinyin: "bāngzhù" },
    { level: 2, vi: "rẻ", zh: "便宜", pinyin: "piányi" },
    { level: 2, vi: "nhưng", zh: "但是", pinyin: "dànshì" },
    { level: 2, vi: "rất", zh: "非常", pinyin: "fēicháng" },
    { level: 2, vi: "cảm thấy; cho rằng", zh: "觉得", pinyin: "juéde" },
    { level: 2, vi: "giới thiệu", zh: "介绍", pinyin: "jièshào" },

    { level: 3, vi: "cuối cùng", zh: "终于", pinyin: "zhōngyú" },
    { level: 3, vi: "ảnh hưởng", zh: "影响", pinyin: "yǐngxiǎng" },
    { level: 3, vi: "quan trọng", zh: "重要", pinyin: "zhòngyào" },
    { level: 3, vi: "thói quen", zh: "习惯", pinyin: "xíguàn" },
    { level: 3, vi: "tiết mục", zh: "节目", pinyin: "jiémù" },
    { level: 3, vi: "văn hóa", zh: "文化", pinyin: "wénhuà" },

    { level: 4, vi: "chuyển; dời", zh: "搬", pinyin: "bān" },
    { level: 4, vi: "hoàn cảnh; môi trường", zh: "环境", pinyin: "huánjìng" },
    { level: 4, vi: "ký ức", zh: "回忆", pinyin: "huíyì" },
    { level: 4, vi: "kiên trì", zh: "坚持", pinyin: "jiānchí" },
    { level: 4, vi: "tiếp tục", zh: "继续", pinyin: "jìxù" },
    { level: 4, vi: "nghiêm túc", zh: "认真", pinyin: "rènzhēn" },

    { level: 5, vi: "biểu đạt", zh: "表达", pinyin: "biǎodá" },
    { level: 5, vi: "tiến hành", zh: "进行", pinyin: "jìnxíng" },
    { level: 5, vi: "thậm chí", zh: "甚至", pinyin: "shènzhì" },
    { level: 5, vi: "hiệu quả", zh: "效果", pinyin: "xiàoguǒ" },
    { level: 5, vi: "cảm xúc", zh: "情绪", pinyin: "qíngxù" },
    { level: 5, vi: "phân tích", zh: "分析", pinyin: "fēnxī" },

    { level: 6, vi: "bất luận; dù", zh: "无论", pinyin: "wúlùn" },
    { level: 6, vi: "thực tiễn", zh: "实践", pinyin: "shíjiàn" },
    { level: 6, vi: "góc độ", zh: "角度", pinyin: "jiǎodù" },
    { level: 6, vi: "xu hướng", zh: "趋势", pinyin: "qūshì" },
    { level: 6, vi: "bản chất", zh: "本质", pinyin: "běnzhì" },
    { level: 6, vi: "điều chỉnh", zh: "调整", pinyin: "tiáozhěng" }
  ],
  dialog: [
    { level: 1, vi: "Tôi là người Việt Nam.", zh: "我是越南人。", pinyin: "Wǒ shì Yuènán rén." },
    { level: 1, vi: "Bạn khỏe không?", zh: "你好吗？", pinyin: "Nǐ hǎo ma?" },
    { level: 1, vi: "Tôi muốn uống nước.", zh: "我想喝水。", pinyin: "Wǒ xiǎng hē shuǐ." },
    { level: 1, vi: "Hôm nay trời rất đẹp.", zh: "今天天气很好。", pinyin: "Jīntiān tiānqì hěn hǎo." },

    { level: 2, vi: "Anh ấy đang giới thiệu bạn mới.", zh: "他在介绍新朋友。", pinyin: "Tā zài jièshào xīn péngyou." },
    { level: 2, vi: "Cái này rẻ hơn cái kia.", zh: "这个比那个便宜。", pinyin: "Zhège bǐ nàge piányi." },
    { level: 2, vi: "Tôi rất thích học tiếng Trung.", zh: "我非常喜欢学汉语。", pinyin: "Wǒ fēicháng xǐhuan xué Hànyǔ." },
    { level: 2, vi: "Tuy bận nhưng tôi sẽ đến.", zh: "我很忙，但是我会来。", pinyin: "Wǒ hěn máng, dànshì wǒ huì lái." },

    { level: 3, vi: "Cuối cùng tôi cũng hiểu bài này rồi.", zh: "我终于明白这课了。", pinyin: "Wǒ zhōngyú míngbai zhè kè le." },
    { level: 3, vi: "Thói quen này rất quan trọng.", zh: "这个习惯很重要。", pinyin: "Zhège xíguàn hěn zhòngyào." },
    { level: 3, vi: "Chương trình tối nay rất thú vị.", zh: "今天晚上的节目很有意思。", pinyin: "Jīntiān wǎnshang de jiémù hěn yǒu yìsi." },
    { level: 3, vi: "Văn hóa Trung Quốc ảnh hưởng đến nhiều nước.", zh: "中国文化影响很多国家。", pinyin: "Zhōngguó wénhuà yǐngxiǎng hěn duō guójiā." },

    { level: 4, vi: "Tôi sẽ chuyển đến gần công ty hơn.", zh: "我会搬到离公司更近的地方。", pinyin: "Wǒ huì bān dào lí gōngsī gèng jìn de dìfang." },
    { level: 4, vi: "Bạn phải kiên trì luyện nghe mỗi ngày.", zh: "你要坚持每天练听力。", pinyin: "Nǐ yào jiānchí měitiān liàn tīnglì." },
    { level: 4, vi: "Hoàn cảnh ở đây khá yên tĩnh.", zh: "这里的环境比较安静。", pinyin: "Zhèlǐ de huánjìng bǐjiào ānjìng." },
    { level: 4, vi: "Sau khi nghỉ ngơi, tôi tiếp tục làm việc.", zh: "休息以后，我继续工作。", pinyin: "Xiūxi yǐhòu, wǒ jìxù gōngzuò." },

    { level: 5, vi: "Bạn cần biểu đạt ý kiến rõ ràng hơn.", zh: "你需要更清楚地表达意见。", pinyin: "Nǐ xūyào gèng qīngchu de biǎodá yìjiàn." },
    { level: 5, vi: "Chúng ta sẽ tiến hành thảo luận vào chiều nay.", zh: "我们今天下午进行讨论。", pinyin: "Wǒmen jīntiān xiàwǔ jìnxíng tǎolùn." },
    { level: 5, vi: "Hiệu quả học tập phụ thuộc vào phương pháp.", zh: "学习效果取决于方法。", pinyin: "Xuéxí xiàoguǒ qǔjué yú fāngfǎ." },
    { level: 5, vi: "Dù mệt, cô ấy vẫn giữ cảm xúc ổn định.", zh: "即使很累，她的情绪还是很稳定。", pinyin: "Jíshǐ hěn lèi, tā de qíngxù háishi hěn wěndìng." },

    { level: 6, vi: "Dù gặp khó khăn, chúng ta vẫn phải điều chỉnh kế hoạch.", zh: "无论遇到什么困难，我们都要调整计划。", pinyin: "Wúlùn yùdào shénme kùnnan, wǒmen dōu yào tiáozhěng jìhuà." },
    { level: 6, vi: "Từ góc độ thực tiễn, cách làm này hiệu quả hơn.", zh: "从实践的角度来看，这种做法更有效。", pinyin: "Cóng shíjiàn de jiǎodù lái kàn, zhè zhǒng zuòfǎ gèng yǒuxiào." },
    { level: 6, vi: "Chúng ta cần nắm được xu hướng phát triển của thị trường.", zh: "我们需要掌握市场发展的趋势。", pinyin: "Wǒmen xūyào zhǎngwò shìchǎng fāzhǎn de qūshì." },
    { level: 6, vi: "Hiểu được bản chất vấn đề mới có thể giải quyết triệt để.", zh: "只有理解问题的本质，才能彻底解决它。", pinyin: "Zhǐyǒu lǐjiě wèntí de běnzhì, cáinéng chèdǐ jiějué tā." }
  ]
};
