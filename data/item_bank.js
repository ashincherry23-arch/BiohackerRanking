window.BDP_ITEM_BANK = {
  "metadata": {
    "product_name": "Biohacker 决策画像测试 / Biohacker Decision Profile",
    "version": "1.0.0",
    "dimensions": [
      "risk_tolerance",
      "intervention_aggressiveness",
      "evidence_threshold",
      "mechanism_confidence",
      "data_orientation",
      "medical_supervision",
      "experiment_discipline",
      "reversibility_preference",
      "commercial_skepticism",
      "frontier_curiosity"
    ],
    "interest_topics": {
      "MITO": "线粒体 / NAD+",
      "GLUCOSE": "CGM / 血糖",
      "HRV_SLEEP": "HRV / 睡眠",
      "CARDIO": "心血管风险",
      "TRAINING": "训练 / 体能",
      "GUT": "肠道菌群",
      "EASTERN": "东方生活方式",
      "FRONTIER": "前沿实验",
      "SKIN_AGE": "皮肤 / 外观抗衰",
      "DATA": "数据工具 / 可穿戴"
    },
    "modes": {
      "trial": {
        "label": "试用版",
        "total": 36,
        "decision": 30,
        "interest": 6,
        "fixed_item_ids": [
          "Q001",
          "Q002",
          "Q003",
          "Q014",
          "Q015",
          "Q016",
          "Q027",
          "Q028",
          "Q029",
          "Q040",
          "Q041",
          "Q042",
          "Q053",
          "Q054",
          "Q055",
          "Q066",
          "Q067",
          "Q068",
          "Q078",
          "Q079",
          "Q080",
          "Q091",
          "Q092",
          "Q093",
          "Q095",
          "Q098",
          "Q103",
          "Q104",
          "Q105",
          "Q115",
          "I001",
          "I002",
          "I003",
          "I004",
          "I005",
          "I006"
        ]
      },
      "full": {
        "label": "完整版",
        "total": 150,
        "decision": 126,
        "interest": 24
      }
    }
  },
  "trial_item_ids": [
    "Q001",
    "Q002",
    "Q003",
    "Q014",
    "Q015",
    "Q016",
    "Q027",
    "Q028",
    "Q029",
    "Q040",
    "Q041",
    "Q042",
    "Q053",
    "Q054",
    "Q055",
    "Q066",
    "Q067",
    "Q068",
    "Q078",
    "Q079",
    "Q080",
    "Q091",
    "Q092",
    "Q093",
    "Q095",
    "Q098",
    "Q103",
    "Q104",
    "Q105",
    "Q115",
    "I001",
    "I002",
    "I003",
    "I004",
    "I005",
    "I006"
  ],
  "items": [
    {
      "id": "Q001",
      "type": "decision",
      "domain": "HRV / 睡眠 / 自主神经",
      "context": "可穿戴数据解释",
      "discussion": true,
      "redline": false,
      "stem": "你连续三天看到 HRV 比平时高 18%，静息心率下降，但深睡减少、白天焦虑增强，晚上入睡后容易醒。你更倾向采用哪种解释框架？",
      "options": {
        "A": "恢复系统可能在变好，先保持训练计划，但把主观疲劳和睡眠中断单独记录。",
        "B": "这更像压力后的副交感反弹，先降低训练负荷，并观察焦虑和夜醒是否同步改善。",
        "C": "优先怀疑算法或佩戴误差，用同一时间段的手动脉搏、呼吸率和趋势再确认。",
        "D": "既然 HRV 上来了，就加入更强的冷暴露或呼吸训练，看看能不能继续推高指标。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "B": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "C": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "D": {
          "risk_tolerance": 86,
          "intervention_aggressiveness": 88,
          "evidence_threshold": 34,
          "mechanism_confidence": 82,
          "data_orientation": 66,
          "medical_supervision": 25,
          "experiment_discipline": 51,
          "reversibility_preference": 28,
          "commercial_skepticism": 42,
          "frontier_curiosity": 96
        }
      },
      "option_feedback": {
        "A": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "B": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "C": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "D": "偏向前沿干预和快速验证，风险预算明显更高。"
      },
      "option_flags": {
        "D": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "Q002",
      "type": "decision",
      "domain": "HRV / 睡眠 / 自主神经",
      "context": "跨时区恢复",
      "discussion": false,
      "redline": false,
      "stem": "从欧洲飞回后第二天，HRV 降低、静息心率上升、呼吸率轻微上扬，但你睡了 8 小时，下午还有一次高强度间歇训练。你会怎么处理？",
      "options": {
        "A": "取消间歇训练，改成 30 分钟低强度活动和日照，把时差作为主要变量。",
        "B": "照常训练，用训练后的 HRV 和主观疲劳判断身体是否真的没恢复。",
        "C": "把咖啡因、酒精、睡眠时段和体温都记录下来，先做两天趋势判断。",
        "D": "如果没有发热或明显不适，就把训练强度降一档，但保留节奏和动作模式。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "B": {
          "risk_tolerance": 58,
          "intervention_aggressiveness": 70,
          "evidence_threshold": 56,
          "mechanism_confidence": 71,
          "data_orientation": 81,
          "medical_supervision": 41,
          "experiment_discipline": 74,
          "reversibility_preference": 50,
          "commercial_skepticism": 56,
          "frontier_curiosity": 69
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 61,
          "intervention_aggressiveness": 64,
          "evidence_threshold": 53,
          "mechanism_confidence": 88,
          "data_orientation": 72,
          "medical_supervision": 43,
          "experiment_discipline": 67,
          "reversibility_preference": 48,
          "commercial_skepticism": 54,
          "frontier_curiosity": 84
        }
      },
      "option_feedback": {
        "A": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "B": "偏向把指标转化为训练或恢复策略，行动速度较快。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向用机制解释连接多个信号，愿意做中等强度探索。"
      },
      "option_flags": {}
    },
    {
      "id": "Q003",
      "type": "decision",
      "domain": "HRV / 睡眠 / 自主神经",
      "context": "助眠补剂复盘",
      "discussion": false,
      "redline": false,
      "stem": "你试了镁、茶氨酸和芹菜素组合，睡眠评分明显上升，但早晨反应慢，训练热身也更难进入状态。你会优先怎么改？",
      "options": {
        "A": "保留组合，再加一杯咖啡抵消晨间迟钝，先不破坏已经改善的睡眠评分。",
        "B": "一次只去掉一个成分，连续三晚记录入睡、夜醒和晨间反应。",
        "C": "先停用整组补剂一周，确认迟钝是否来自补剂而不是训练累积。",
        "D": "找医生或药师看剂量、相互作用和肝肾代谢风险，再决定是否继续。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "B": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "C": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "D": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        }
      },
      "option_feedback": {
        "A": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "B": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "C": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "D": "偏向让医生、化验和个人数据共同参与决策。"
      },
      "option_flags": {}
    },
    {
      "id": "Q004",
      "type": "decision",
      "domain": "HRV / 睡眠 / 自主神经",
      "context": "睡眠呼吸风险",
      "discussion": false,
      "redline": true,
      "stem": "你的睡眠评分一直不错，但伴侣说你打鼾变重，手表显示夜间血氧偶尔低到 88%，白天开会容易犯困。你更倾向下一步？",
      "options": {
        "A": "先买更贵的睡眠戒指交叉验证，等多个设备都提示异常再处理。",
        "B": "尽快做睡眠呼吸筛查或就医评估，同时记录体重、饮酒和仰卧睡眠比例。",
        "C": "先从减酒、侧睡和鼻腔通气入手，两周后看血氧和白天精神是否改善。",
        "D": "把睡眠评分作为主要依据，只要总分稳定就暂时不扩大检查。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "B": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "C": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "D": {
          "risk_tolerance": 49,
          "intervention_aggressiveness": 38,
          "evidence_threshold": 43,
          "mechanism_confidence": 48,
          "data_orientation": 29,
          "medical_supervision": 37,
          "experiment_discipline": 39,
          "reversibility_preference": 64,
          "commercial_skepticism": 38,
          "frontier_curiosity": 46
        }
      },
      "option_feedback": {
        "A": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "B": "偏向让医生、化验和个人数据共同参与决策。",
        "C": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "D": "偏向根据体感和生活节奏调整，对量化系统依赖较低。"
      },
      "option_flags": {
        "D": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "Q005",
      "type": "decision",
      "domain": "HRV / 睡眠 / 自主神经",
      "context": "早期感染信号",
      "discussion": false,
      "redline": true,
      "stem": "一晚聚餐后，你的静息心率升高 9 次/分、呼吸率升高、HRV 下降，早上嗓子发紧但没有发热。今天原计划冷暴露加腿部训练。你会怎么做？",
      "options": {
        "A": "把冷暴露取消，训练降为轻活动，重点观察体温、症状和静息心率回落。",
        "B": "只要没有发热就按计划执行，用训练反应判断免疫系统是否扛得住。",
        "C": "保留冷暴露但缩短时间，因为冷刺激可能帮助精神状态。",
        "D": "先做一次抗原或常规检测，结合症状和数据决定是否完全休息。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "B": {
          "risk_tolerance": 58,
          "intervention_aggressiveness": 70,
          "evidence_threshold": 56,
          "mechanism_confidence": 71,
          "data_orientation": 81,
          "medical_supervision": 41,
          "experiment_discipline": 74,
          "reversibility_preference": 50,
          "commercial_skepticism": 56,
          "frontier_curiosity": 69
        },
        "C": {
          "risk_tolerance": 86,
          "intervention_aggressiveness": 88,
          "evidence_threshold": 34,
          "mechanism_confidence": 82,
          "data_orientation": 66,
          "medical_supervision": 25,
          "experiment_discipline": 51,
          "reversibility_preference": 28,
          "commercial_skepticism": 42,
          "frontier_curiosity": 96
        },
        "D": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        }
      },
      "option_feedback": {
        "A": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "B": "偏向把指标转化为训练或恢复策略，行动速度较快。",
        "C": "偏向前沿干预和快速验证，风险预算明显更高。",
        "D": "偏向让医生、化验和个人数据共同参与决策。"
      },
      "option_flags": {
        "B": [
          "redline_if_pushed"
        ],
        "C": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "Q006",
      "type": "decision",
      "domain": "HRV / 睡眠 / 自主神经",
      "context": "咖啡因边界",
      "discussion": false,
      "redline": false,
      "stem": "你把咖啡因截止时间提前到中午后，入睡更快，但下午训练表现下降、工作效率也下滑。你会怎么设计下一轮？",
      "options": {
        "A": "固定训练日少量咖啡因，非训练日保持中午截止，分开看睡眠和表现。",
        "B": "把咖啡因换成更贵的无刺激提神补剂，避免再动睡眠变量。",
        "C": "继续严格中午截止，表现下降是适应期的一部分。",
        "D": "用随机顺序测试中午、下午 2 点、下午 4 点三种截止时间，比较睡眠和训练输出。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 61,
          "intervention_aggressiveness": 64,
          "evidence_threshold": 53,
          "mechanism_confidence": 88,
          "data_orientation": 72,
          "medical_supervision": 43,
          "experiment_discipline": 67,
          "reversibility_preference": 48,
          "commercial_skepticism": 54,
          "frontier_curiosity": 84
        },
        "B": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "C": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "D": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        }
      },
      "option_feedback": {
        "A": "偏向用机制解释连接多个信号，愿意做中等强度探索。",
        "B": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "C": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "D": "偏向把问题拆成可测变量，用复测和记录来减少误判。"
      },
      "option_flags": {}
    },
    {
      "id": "Q007",
      "type": "decision",
      "domain": "HRV / 睡眠 / 自主神经",
      "context": "褪黑素剂量",
      "discussion": true,
      "redline": true,
      "stem": "你跨时区出差后用褪黑素，第一晚有效，第二晚效果变弱。社群里有人建议把剂量翻倍并连续吃两周。你会怎么回应自己的行动冲动？",
      "options": {
        "A": "先确认光照、上床时间和咖啡因，再用低剂量短期策略，不把剂量当作第一按钮。",
        "B": "在短期跨时区场景里小幅上调剂量，用白天困倦和入睡时间判断是否可接受。",
        "C": "咨询医生或药师，尤其确认正在使用的药物和白天嗜睡风险。",
        "D": "暂停褪黑素，改用晨间强光、晚间暗光和固定起床时间来重建节律。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "B": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "C": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "D": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        }
      },
      "option_feedback": {
        "A": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "B": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "C": "偏向让医生、化验和个人数据共同参与决策。",
        "D": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。"
      },
      "option_flags": {
        "B": [
          "high_risk_execution"
        ]
      }
    },
    {
      "id": "Q008",
      "type": "decision",
      "domain": "HRV / 睡眠 / 自主神经",
      "context": "女性周期与恢复",
      "discussion": false,
      "redline": false,
      "stem": "你在黄体期看到 HRV 降低、静息心率上升，训练时同样配速更吃力，但睡眠和饮食没有明显变化。你会优先采用哪种策略？",
      "options": {
        "A": "把周期阶段作为解释变量，暂时调整强度预期，而不是立即寻找新干预。",
        "B": "增加补剂和冷暴露，尽量把 HRV 拉回卵泡期水平。",
        "C": "用 2 到 3 个周期建立自己的基线，再决定哪些变化值得干预。",
        "D": "如果伴随异常疼痛、出血或情绪波动，先去做妇科或内分泌评估。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 61,
          "intervention_aggressiveness": 64,
          "evidence_threshold": 53,
          "mechanism_confidence": 88,
          "data_orientation": 72,
          "medical_supervision": 43,
          "experiment_discipline": 67,
          "reversibility_preference": 48,
          "commercial_skepticism": 54,
          "frontier_curiosity": 84
        },
        "B": {
          "risk_tolerance": 86,
          "intervention_aggressiveness": 88,
          "evidence_threshold": 34,
          "mechanism_confidence": 82,
          "data_orientation": 66,
          "medical_supervision": 25,
          "experiment_discipline": 51,
          "reversibility_preference": 28,
          "commercial_skepticism": 42,
          "frontier_curiosity": 96
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        }
      },
      "option_feedback": {
        "A": "偏向用机制解释连接多个信号，愿意做中等强度探索。",
        "B": "偏向前沿干预和快速验证，风险预算明显更高。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向让医生、化验和个人数据共同参与决策。"
      },
      "option_flags": {}
    },
    {
      "id": "Q009",
      "type": "decision",
      "domain": "HRV / 睡眠 / 自主神经",
      "context": "冷暴露与睡眠",
      "discussion": true,
      "redline": false,
      "stem": "晚间冷水浴让你的 HRV 更高，也让社交平台上的分享很有反馈，但你发现入睡延迟、夜间醒来增加。你会怎么权衡？",
      "options": {
        "A": "把冷暴露移到白天或训练后，睡前保留更温和的降温策略。",
        "B": "继续晚间冷水浴，HRV 改善说明方向对，睡眠延迟可能会适应。",
        "C": "暂停两周，再用 ABAB 设计确认冷暴露和夜醒之间的关系。",
        "D": "换成桑拿或热水浴，优先尝试对睡眠更可逆的体温干预。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "B": {
          "risk_tolerance": 86,
          "intervention_aggressiveness": 88,
          "evidence_threshold": 34,
          "mechanism_confidence": 82,
          "data_orientation": 66,
          "medical_supervision": 25,
          "experiment_discipline": 51,
          "reversibility_preference": 28,
          "commercial_skepticism": 42,
          "frontier_curiosity": 96
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 61,
          "intervention_aggressiveness": 64,
          "evidence_threshold": 53,
          "mechanism_confidence": 88,
          "data_orientation": 72,
          "medical_supervision": 43,
          "experiment_discipline": 67,
          "reversibility_preference": 48,
          "commercial_skepticism": 54,
          "frontier_curiosity": 84
        }
      },
      "option_feedback": {
        "A": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "B": "偏向前沿干预和快速验证，风险预算明显更高。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向用机制解释连接多个信号，愿意做中等强度探索。"
      },
      "option_flags": {}
    },
    {
      "id": "Q010",
      "type": "decision",
      "domain": "HRV / 睡眠 / 自主神经",
      "context": "恢复绿灯与疼痛",
      "discussion": false,
      "redline": true,
      "stem": "设备给出恢复绿灯，HRV 和睡眠都不错，但你的跟腱在热身时有持续牵拉感。你会如何决定今天的跑步课？",
      "options": {
        "A": "信任恢复分数，完成计划，但降低主观用力。",
        "B": "改成自行车或椭圆机，把疼痛作为高优先级信号。",
        "C": "先做疼痛量表和活动度测试，若热身后仍明显存在就停止跑步。",
        "D": "预约物理治疗或运动医学评估，尤其如果这种疼痛已经重复出现。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 58,
          "intervention_aggressiveness": 70,
          "evidence_threshold": 56,
          "mechanism_confidence": 71,
          "data_orientation": 81,
          "medical_supervision": 41,
          "experiment_discipline": 74,
          "reversibility_preference": 50,
          "commercial_skepticism": 56,
          "frontier_curiosity": 69
        },
        "B": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        }
      },
      "option_feedback": {
        "A": "偏向把指标转化为训练或恢复策略，行动速度较快。",
        "B": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向让医生、化验和个人数据共同参与决策。"
      },
      "option_flags": {
        "A": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "Q011",
      "type": "decision",
      "domain": "HRV / 睡眠 / 自主神经",
      "context": "呼吸训练依赖",
      "discussion": false,
      "redline": false,
      "stem": "你每天做 40 分钟呼吸训练，HRV 趋势更好，但发现自己越来越不愿面对工作冲突，只想靠训练把状态压下去。你会怎么理解？",
      "options": {
        "A": "把 HRV 改善视为有效证据，继续增加训练时长。",
        "B": "保留短时练习，但把情绪触发和行为回避单独记录，必要时找心理专业人士讨论。",
        "C": "暂停所有呼吸训练，避免它变成逃避工具。",
        "D": "把练习改成固定低剂量，并加入对睡眠、工作表现和社交行为的复盘。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 86,
          "intervention_aggressiveness": 88,
          "evidence_threshold": 34,
          "mechanism_confidence": 82,
          "data_orientation": 66,
          "medical_supervision": 25,
          "experiment_discipline": 51,
          "reversibility_preference": 28,
          "commercial_skepticism": 42,
          "frontier_curiosity": 96
        },
        "B": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "C": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "D": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        }
      },
      "option_feedback": {
        "A": "偏向前沿干预和快速验证，风险预算明显更高。",
        "B": "偏向让医生、化验和个人数据共同参与决策。",
        "C": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "D": "偏向把问题拆成可测变量，用复测和记录来减少误判。"
      },
      "option_flags": {}
    },
    {
      "id": "Q012",
      "type": "decision",
      "domain": "HRV / 睡眠 / 自主神经",
      "context": "睡眠压缩",
      "discussion": false,
      "redline": true,
      "stem": "你尝试把睡眠压到 6 小时以争取工作时间，前两天精神兴奋，CGM 平均值上升、晚间食欲增强，训练恢复变慢。你会怎么处理？",
      "options": {
        "A": "继续两周，等身体适应后再评估，短期波动不能说明问题。",
        "B": "停止睡眠压缩，把 CGM、食欲和训练恢复作为负反馈信号。",
        "C": "保留 6 小时睡眠，但增加午睡、咖啡因和补剂来抵消影响。",
        "D": "做更小幅度的起床时间调整，并提前设定停止规则。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "B": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "C": {
          "risk_tolerance": 58,
          "intervention_aggressiveness": 70,
          "evidence_threshold": 56,
          "mechanism_confidence": 71,
          "data_orientation": 81,
          "medical_supervision": 41,
          "experiment_discipline": 74,
          "reversibility_preference": 50,
          "commercial_skepticism": 56,
          "frontier_curiosity": 69
        },
        "D": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        }
      },
      "option_feedback": {
        "A": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "B": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "C": "偏向把指标转化为训练或恢复策略，行动速度较快。",
        "D": "偏向把问题拆成可测变量，用复测和记录来减少误判。"
      },
      "option_flags": {
        "A": [
          "high_risk_execution"
        ],
        "C": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "Q013",
      "type": "decision",
      "domain": "HRV / 睡眠 / 自主神经",
      "context": "药物影响指标",
      "discussion": false,
      "redline": true,
      "stem": "你因为偏头痛开始使用医生开的药，之后静息心率下降、HRV 上升，社群有人说这代表恢复能力显著提升。你会怎么解读？",
      "options": {
        "A": "把这段数据从长期趋势里标注出来，不直接当作训练适应改善。",
        "B": "既然指标更好，可以逐步增加训练量，充分利用窗口期。",
        "C": "和开药医生讨论心率、血压和运动反应，确认是否需要调整监测方式。",
        "D": "换一个可穿戴设备，排除算法对药物状态不敏感的问题。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "B": {
          "risk_tolerance": 86,
          "intervention_aggressiveness": 88,
          "evidence_threshold": 34,
          "mechanism_confidence": 82,
          "data_orientation": 66,
          "medical_supervision": 25,
          "experiment_discipline": 51,
          "reversibility_preference": 28,
          "commercial_skepticism": 42,
          "frontier_curiosity": 96
        },
        "C": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "D": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        }
      },
      "option_feedback": {
        "A": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "B": "偏向前沿干预和快速验证，风险预算明显更高。",
        "C": "偏向让医生、化验和个人数据共同参与决策。",
        "D": "偏向先怀疑测量、营销和单次波动，再决定是否行动。"
      },
      "option_flags": {
        "B": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "Q014",
      "type": "decision",
      "domain": "CGM / 血糖 / 代谢灵活性",
      "context": "餐后曲线解释",
      "discussion": true,
      "redline": false,
      "stem": "同样一碗燕麦，平日餐后峰值 7.2 mmol/L，昨晚只睡 5 小时后峰值到 9.1，且下降更慢。你会优先改哪个变量？",
      "options": {
        "A": "先把燕麦从饮食中移除，峰值高说明它不适合你。",
        "B": "先恢复睡眠，再复测同一餐，避免把睡眠压力误判成食物问题。",
        "C": "给燕麦加蛋白质和脂肪，直接优化曲线形状。",
        "D": "保留餐食，增加餐后步行，观察峰值和回落时间是否变化。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 58,
          "intervention_aggressiveness": 70,
          "evidence_threshold": 56,
          "mechanism_confidence": 71,
          "data_orientation": 81,
          "medical_supervision": 41,
          "experiment_discipline": 74,
          "reversibility_preference": 50,
          "commercial_skepticism": 56,
          "frontier_curiosity": 69
        },
        "B": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "C": {
          "risk_tolerance": 61,
          "intervention_aggressiveness": 64,
          "evidence_threshold": 53,
          "mechanism_confidence": 88,
          "data_orientation": 72,
          "medical_supervision": 43,
          "experiment_discipline": 67,
          "reversibility_preference": 48,
          "commercial_skepticism": 54,
          "frontier_curiosity": 84
        },
        "D": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        }
      },
      "option_feedback": {
        "A": "偏向把指标转化为训练或恢复策略，行动速度较快。",
        "B": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "C": "偏向用机制解释连接多个信号，愿意做中等强度探索。",
        "D": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。"
      },
      "option_flags": {}
    },
    {
      "id": "Q015",
      "type": "decision",
      "domain": "CGM / 血糖 / 代谢灵活性",
      "context": "餐后行动按钮",
      "discussion": false,
      "redline": false,
      "stem": "晚餐后 CGM 经常出现 8.5 左右峰值，30 分钟后下降。你最想先试哪种低成本干预？",
      "options": {
        "A": "餐后 10 到 15 分钟散步，先看峰值和曲线面积是否下降。",
        "B": "直接买一组控糖补剂，把曲线压平更省事。",
        "C": "把碳水集中到训练后，其他晚餐尽量低碳。",
        "D": "先做指尖血糖交叉验证，确认 CGM 峰值不是传感器误差。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "B": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "C": {
          "risk_tolerance": 61,
          "intervention_aggressiveness": 64,
          "evidence_threshold": 53,
          "mechanism_confidence": 88,
          "data_orientation": 72,
          "medical_supervision": 43,
          "experiment_discipline": 67,
          "reversibility_preference": 48,
          "commercial_skepticism": 54,
          "frontier_curiosity": 84
        },
        "D": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        }
      },
      "option_feedback": {
        "A": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "B": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "C": "偏向用机制解释连接多个信号，愿意做中等强度探索。",
        "D": "偏向先怀疑测量、营销和单次波动，再决定是否行动。"
      },
      "option_flags": {}
    },
    {
      "id": "Q016",
      "type": "decision",
      "domain": "CGM / 血糖 / 代谢灵活性",
      "context": "夜间低糖报警",
      "discussion": false,
      "redline": false,
      "stem": "CGM 连续两晚提示低血糖，但你没有出汗、心慌或醒来，低值都出现在侧睡压到传感器的一侧。你会怎么做？",
      "options": {
        "A": "先把它当成压迫性低值，调整佩戴位置并用指尖血糖确认。",
        "B": "立刻睡前加餐，避免夜间低血糖影响大脑。",
        "C": "把晚间运动和饮酒记录起来，如果低值仍重复再扩大评估。",
        "D": "联系医生，尤其如果之后出现症状或指尖血糖也偏低。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "B": {
          "risk_tolerance": 58,
          "intervention_aggressiveness": 70,
          "evidence_threshold": 56,
          "mechanism_confidence": 71,
          "data_orientation": 81,
          "medical_supervision": 41,
          "experiment_discipline": 74,
          "reversibility_preference": 50,
          "commercial_skepticism": 56,
          "frontier_curiosity": 69
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        }
      },
      "option_feedback": {
        "A": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "B": "偏向把指标转化为训练或恢复策略，行动速度较快。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向让医生、化验和个人数据共同参与决策。"
      },
      "option_flags": {}
    },
    {
      "id": "Q017",
      "type": "decision",
      "domain": "CGM / 血糖 / 代谢灵活性",
      "context": "空腹血糖升高",
      "discussion": false,
      "redline": false,
      "stem": "你空腹血糖连续一周偏高，但餐后曲线正常，近期工作压力大、早醒明显、早晨皮质醇感很强。你会优先采用哪种解释？",
      "options": {
        "A": "把压力和睡眠作为主要变量，先调整节律和晚间训练时间。",
        "B": "说明胰岛素抵抗已经很明显，立即开始严格低碳。",
        "C": "做 HbA1c、空腹胰岛素和必要的医学评估，把 CGM 趋势放进更完整背景。",
        "D": "继续观察，不想因为单个指标打乱生活。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 61,
          "intervention_aggressiveness": 64,
          "evidence_threshold": 53,
          "mechanism_confidence": 88,
          "data_orientation": 72,
          "medical_supervision": 43,
          "experiment_discipline": 67,
          "reversibility_preference": 48,
          "commercial_skepticism": 54,
          "frontier_curiosity": 84
        },
        "B": {
          "risk_tolerance": 86,
          "intervention_aggressiveness": 88,
          "evidence_threshold": 34,
          "mechanism_confidence": 82,
          "data_orientation": 66,
          "medical_supervision": 25,
          "experiment_discipline": 51,
          "reversibility_preference": 28,
          "commercial_skepticism": 42,
          "frontier_curiosity": 96
        },
        "C": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "D": {
          "risk_tolerance": 49,
          "intervention_aggressiveness": 38,
          "evidence_threshold": 43,
          "mechanism_confidence": 48,
          "data_orientation": 29,
          "medical_supervision": 37,
          "experiment_discipline": 39,
          "reversibility_preference": 64,
          "commercial_skepticism": 38,
          "frontier_curiosity": 46
        }
      },
      "option_feedback": {
        "A": "偏向用机制解释连接多个信号，愿意做中等强度探索。",
        "B": "偏向前沿干预和快速验证，风险预算明显更高。",
        "C": "偏向让医生、化验和个人数据共同参与决策。",
        "D": "偏向根据体感和生活节奏调整，对量化系统依赖较低。"
      },
      "option_flags": {}
    },
    {
      "id": "Q018",
      "type": "decision",
      "domain": "CGM / 血糖 / 代谢灵活性",
      "context": "低碳与血脂",
      "discussion": true,
      "redline": true,
      "stem": "你低碳 8 周后 CGM 非常平稳，体重下降，但 LDL-C 和 ApoB 明显升高，力量训练表现也下降。你会怎么调整？",
      "options": {
        "A": "继续低碳，血糖稳定的收益更直接，血脂以后再看。",
        "B": "引入训练日前后的碳水，复测血脂、体能和 CGM 曲线。",
        "C": "和医生讨论 ApoB 风险，再决定是否修改饮食或进一步检查。",
        "D": "改回高碳低脂，因为 LDL 一升就说明低碳不适合你。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 86,
          "intervention_aggressiveness": 88,
          "evidence_threshold": 34,
          "mechanism_confidence": 82,
          "data_orientation": 66,
          "medical_supervision": 25,
          "experiment_discipline": 51,
          "reversibility_preference": 28,
          "commercial_skepticism": 42,
          "frontier_curiosity": 96
        },
        "B": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "C": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "D": {
          "risk_tolerance": 49,
          "intervention_aggressiveness": 38,
          "evidence_threshold": 43,
          "mechanism_confidence": 48,
          "data_orientation": 29,
          "medical_supervision": 37,
          "experiment_discipline": 39,
          "reversibility_preference": 64,
          "commercial_skepticism": 38,
          "frontier_curiosity": 46
        }
      },
      "option_feedback": {
        "A": "偏向前沿干预和快速验证，风险预算明显更高。",
        "B": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "C": "偏向让医生、化验和个人数据共同参与决策。",
        "D": "偏向根据体感和生活节奏调整，对量化系统依赖较低。"
      },
      "option_flags": {
        "A": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "Q019",
      "type": "decision",
      "domain": "CGM / 血糖 / 代谢灵活性",
      "context": "社媒控糖技巧",
      "discussion": true,
      "redline": false,
      "stem": "你看到热门视频说餐前醋、先菜后饭、冷饭复热可以显著延缓衰老。你对这类技巧的第一反应是什么？",
      "options": {
        "A": "挑一个最容易执行的技巧，用 CGM 看自己是否真的受益。",
        "B": "只要机制说得通就一起上，组合拳更可能有效。",
        "C": "先看研究人群、效果大小和长期可持续性，再决定是否值得试。",
        "D": "如果它不影响社交和饮食愉悦，可以作为温和工具，但不把它神化。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "B": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "C": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "D": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        }
      },
      "option_feedback": {
        "A": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "B": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "C": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "D": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。"
      },
      "option_flags": {}
    },
    {
      "id": "Q020",
      "type": "decision",
      "domain": "CGM / 血糖 / 代谢灵活性",
      "context": "二甲双胍冲动",
      "discussion": true,
      "redline": true,
      "stem": "你没有糖尿病，但 CGM 显示几次高碳餐后峰值偏高。社群里有人说低剂量二甲双胍适合长寿人群。你会怎么做？",
      "options": {
        "A": "先做 HbA1c、空腹胰岛素、肾功能等基础评估，并找医生讨论适应证和风险。",
        "B": "先从餐后步行、进餐顺序和力量训练入手，复测后再考虑更强干预。",
        "C": "先做一个低剂量 4 周试验，记录 CGM 和胃肠反应，再根据数据决定是否继续。",
        "D": "完全不考虑任何药物，所有血糖问题都应只靠意志控制饮食。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "B": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "C": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "D": {
          "risk_tolerance": 49,
          "intervention_aggressiveness": 38,
          "evidence_threshold": 43,
          "mechanism_confidence": 48,
          "data_orientation": 29,
          "medical_supervision": 37,
          "experiment_discipline": 39,
          "reversibility_preference": 64,
          "commercial_skepticism": 38,
          "frontier_curiosity": 46
        }
      },
      "option_feedback": {
        "A": "偏向让医生、化验和个人数据共同参与决策。",
        "B": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "C": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "D": "偏向根据体感和生活节奏调整，对量化系统依赖较低。"
      },
      "option_flags": {
        "C": [
          "high_risk_execution"
        ]
      }
    },
    {
      "id": "Q021",
      "type": "decision",
      "domain": "CGM / 血糖 / 代谢灵活性",
      "context": "长时间禁食",
      "discussion": false,
      "redline": true,
      "stem": "你把进食窗口压到 4 小时，CGM 更平稳，但夜间醒来、情绪易怒，训练时爆发力下降。你会如何判断？",
      "options": {
        "A": "这是代谢切换期，继续推进到身体适应。",
        "B": "把禁食窗口放宽，优先看睡眠、情绪和训练是否恢复。",
        "C": "保留禁食，用电解质、咖啡和补剂压住不适。",
        "D": "改成周期化方案，只在低训练负荷日使用较长禁食。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "B": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "C": {
          "risk_tolerance": 58,
          "intervention_aggressiveness": 70,
          "evidence_threshold": 56,
          "mechanism_confidence": 71,
          "data_orientation": 81,
          "medical_supervision": 41,
          "experiment_discipline": 74,
          "reversibility_preference": 50,
          "commercial_skepticism": 56,
          "frontier_curiosity": 69
        },
        "D": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        }
      },
      "option_feedback": {
        "A": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "B": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "C": "偏向把指标转化为训练或恢复策略，行动速度较快。",
        "D": "偏向把问题拆成可测变量，用复测和记录来减少误判。"
      },
      "option_flags": {
        "A": [
          "high_risk_execution"
        ],
        "C": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "Q022",
      "type": "decision",
      "domain": "CGM / 血糖 / 代谢灵活性",
      "context": "训练时机",
      "discussion": false,
      "redline": false,
      "stem": "午餐后血糖峰值偏高，但你发现饭后立刻运动会胃胀，饭后 45 分钟运动则曲线下降更平稳。你会怎么安排？",
      "options": {
        "A": "把运动时间固定在饭后 45 分钟，用舒适度和曲线共同决定。",
        "B": "为了曲线好看，饭后马上运动，胃胀可以忍。",
        "C": "先减少午餐碳水，避免需要靠运动补救。",
        "D": "用几种时机随机交替测试，再看峰值、回落和主观舒适度。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "B": {
          "risk_tolerance": 58,
          "intervention_aggressiveness": 70,
          "evidence_threshold": 56,
          "mechanism_confidence": 71,
          "data_orientation": 81,
          "medical_supervision": 41,
          "experiment_discipline": 74,
          "reversibility_preference": 50,
          "commercial_skepticism": 56,
          "frontier_curiosity": 69
        },
        "C": {
          "risk_tolerance": 61,
          "intervention_aggressiveness": 64,
          "evidence_threshold": 53,
          "mechanism_confidence": 88,
          "data_orientation": 72,
          "medical_supervision": 43,
          "experiment_discipline": 67,
          "reversibility_preference": 48,
          "commercial_skepticism": 54,
          "frontier_curiosity": 84
        },
        "D": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        }
      },
      "option_feedback": {
        "A": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "B": "偏向把指标转化为训练或恢复策略，行动速度较快。",
        "C": "偏向用机制解释连接多个信号，愿意做中等强度探索。",
        "D": "偏向把问题拆成可测变量，用复测和记录来减少误判。"
      },
      "option_flags": {}
    },
    {
      "id": "Q023",
      "type": "decision",
      "domain": "CGM / 血糖 / 代谢灵活性",
      "context": "抗性淀粉实验",
      "discussion": false,
      "redline": false,
      "stem": "你听说米饭冷藏再加热能降低餐后血糖。第一次测试峰值确实更低，但当天午睡和步数也不同。你会怎么复盘？",
      "options": {
        "A": "先把它加入长期饮食，低峰值已经足够说明方向。",
        "B": "设计同等睡眠、同等步数、同等配菜的重复测试。",
        "C": "看机制和可执行性都不错，作为饮食小技巧保留即可。",
        "D": "对单次 CGM 结果保持保留，等多次测试再改变主食策略。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "B": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "C": {
          "risk_tolerance": 61,
          "intervention_aggressiveness": 64,
          "evidence_threshold": 53,
          "mechanism_confidence": 88,
          "data_orientation": 72,
          "medical_supervision": 43,
          "experiment_discipline": 67,
          "reversibility_preference": 48,
          "commercial_skepticism": 54,
          "frontier_curiosity": 84
        },
        "D": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        }
      },
      "option_feedback": {
        "A": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "B": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "C": "偏向用机制解释连接多个信号，愿意做中等强度探索。",
        "D": "偏向先怀疑测量、营销和单次波动，再决定是否行动。"
      },
      "option_flags": {}
    },
    {
      "id": "Q024",
      "type": "decision",
      "domain": "CGM / 血糖 / 代谢灵活性",
      "context": "传感器不一致",
      "discussion": false,
      "redline": false,
      "stem": "新一枚 CGM 比上一枚平均高 0.8 mmol/L，但指尖血糖没有同等变化。你会如何处理这批数据？",
      "options": {
        "A": "把两枚传感器数据直接拼接，因为趋势比绝对值重要。",
        "B": "标记传感器批次，使用同一枚内部趋势，不做跨批次绝对比较。",
        "C": "换品牌，当前品牌已经不可信。",
        "D": "用指尖血糖校准关键时段，并把偏差写进复盘。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 58,
          "intervention_aggressiveness": 70,
          "evidence_threshold": 56,
          "mechanism_confidence": 71,
          "data_orientation": 81,
          "medical_supervision": 41,
          "experiment_discipline": 74,
          "reversibility_preference": 50,
          "commercial_skepticism": 56,
          "frontier_curiosity": 69
        },
        "B": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "C": {
          "risk_tolerance": 49,
          "intervention_aggressiveness": 38,
          "evidence_threshold": 43,
          "mechanism_confidence": 48,
          "data_orientation": 29,
          "medical_supervision": 37,
          "experiment_discipline": 39,
          "reversibility_preference": 64,
          "commercial_skepticism": 38,
          "frontier_curiosity": 46
        },
        "D": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        }
      },
      "option_feedback": {
        "A": "偏向把指标转化为训练或恢复策略，行动速度较快。",
        "B": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "C": "偏向根据体感和生活节奏调整，对量化系统依赖较低。",
        "D": "偏向先怀疑测量、营销和单次波动，再决定是否行动。"
      },
      "option_flags": {}
    },
    {
      "id": "Q025",
      "type": "decision",
      "domain": "CGM / 血糖 / 代谢灵活性",
      "context": "GLP-1 微剂量话题",
      "discussion": true,
      "redline": true,
      "stem": "你体重正常，但想用 GLP-1 微剂量降低食欲、让 CGM 更漂亮。朋友说很多人这样做，医生未参与。你会怎么决定？",
      "options": {
        "A": "暂不尝试，先明确目标是体重、血糖还是进食行为，并做医学风险评估。",
        "B": "如果能拿到药，就用最低剂量试一个月，数据会说明值不值。",
        "C": "找医生讨论是否有适应证、禁忌证和停药后反弹风险。",
        "D": "把精力放在力量训练、蛋白质和进食结构上，因为这些更可逆。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "B": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "C": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "D": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        }
      },
      "option_feedback": {
        "A": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "B": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "C": "偏向让医生、化验和个人数据共同参与决策。",
        "D": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。"
      },
      "option_flags": {
        "B": [
          "high_risk_execution"
        ]
      }
    },
    {
      "id": "Q026",
      "type": "decision",
      "domain": "CGM / 血糖 / 代谢灵活性",
      "context": "小檗碱与低血糖",
      "discussion": false,
      "redline": true,
      "stem": "你在空腹训练日服用小檗碱，训练后 CGM 报低，手抖、心慌，吃东西后缓解。你会怎么做？",
      "options": {
        "A": "停止在空腹训练日前后使用，记录症状并考虑咨询医生。",
        "B": "把剂量减半继续试，找到既控糖又不心慌的范围。",
        "C": "增加训练后碳水，把低血糖当作补给不足处理。",
        "D": "复盘补剂、禁食、训练强度的叠加效应，重新设停止规则。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "B": {
          "risk_tolerance": 86,
          "intervention_aggressiveness": 88,
          "evidence_threshold": 34,
          "mechanism_confidence": 82,
          "data_orientation": 66,
          "medical_supervision": 25,
          "experiment_discipline": 51,
          "reversibility_preference": 28,
          "commercial_skepticism": 42,
          "frontier_curiosity": 96
        },
        "C": {
          "risk_tolerance": 58,
          "intervention_aggressiveness": 70,
          "evidence_threshold": 56,
          "mechanism_confidence": 71,
          "data_orientation": 81,
          "medical_supervision": 41,
          "experiment_discipline": 74,
          "reversibility_preference": 50,
          "commercial_skepticism": 56,
          "frontier_curiosity": 69
        },
        "D": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        }
      },
      "option_feedback": {
        "A": "偏向让医生、化验和个人数据共同参与决策。",
        "B": "偏向前沿干预和快速验证，风险预算明显更高。",
        "C": "偏向把指标转化为训练或恢复策略，行动速度较快。",
        "D": "偏向把问题拆成可测变量，用复测和记录来减少误判。"
      },
      "option_flags": {
        "B": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "Q027",
      "type": "decision",
      "domain": "ApoB / 血脂 / 血压 / 心血管风险",
      "context": "ApoB 与生活方式",
      "discussion": true,
      "redline": true,
      "stem": "你体脂低、训练规律、甘油三酯低，但 ApoB 持续偏高，家族里有早发心梗。你会优先怎么行动？",
      "options": {
        "A": "找医生做整体心血管风险评估，再讨论饮食、影像或药物选项。",
        "B": "继续保持生活方式，体脂和甘油三酯好说明真实风险不大。",
        "C": "调整饱和脂肪、膳食纤维和体重稳定性，6 到 12 周后复测 ApoB。",
        "D": "先做更多自费检测，把所有指标收集齐再决定是否行动。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "B": {
          "risk_tolerance": 49,
          "intervention_aggressiveness": 38,
          "evidence_threshold": 43,
          "mechanism_confidence": 48,
          "data_orientation": 29,
          "medical_supervision": 37,
          "experiment_discipline": 39,
          "reversibility_preference": 64,
          "commercial_skepticism": 38,
          "frontier_curiosity": 46
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        }
      },
      "option_feedback": {
        "A": "偏向让医生、化验和个人数据共同参与决策。",
        "B": "偏向根据体感和生活节奏调整，对量化系统依赖较低。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向先怀疑测量、营销和单次波动，再决定是否行动。"
      },
      "option_flags": {
        "B": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "Q028",
      "type": "decision",
      "domain": "ApoB / 血脂 / 血压 / 心血管风险",
      "context": "低碳高 LDL",
      "discussion": true,
      "redline": true,
      "stem": "你低碳后精神更稳、腰围下降，但 LDL-C 和 ApoB 升高。社群说这是 lean mass hyper-responder，不必担心。你会如何判断？",
      "options": {
        "A": "保留低碳框架，但测试更低饱和脂肪、更高不饱和脂肪和可溶性纤维。",
        "B": "相信社群模型，代谢健康的人 LDL 高也可能是适应。",
        "C": "用医生评估、家族史、血压、Lp(a) 和必要影像把风险放进完整背景。",
        "D": "直接放弃低碳，因为 LDL 上升就是失败信号。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "B": {
          "risk_tolerance": 61,
          "intervention_aggressiveness": 64,
          "evidence_threshold": 53,
          "mechanism_confidence": 88,
          "data_orientation": 72,
          "medical_supervision": 43,
          "experiment_discipline": 67,
          "reversibility_preference": 48,
          "commercial_skepticism": 54,
          "frontier_curiosity": 84
        },
        "C": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "D": {
          "risk_tolerance": 49,
          "intervention_aggressiveness": 38,
          "evidence_threshold": 43,
          "mechanism_confidence": 48,
          "data_orientation": 29,
          "medical_supervision": 37,
          "experiment_discipline": 39,
          "reversibility_preference": 64,
          "commercial_skepticism": 38,
          "frontier_curiosity": 46
        }
      },
      "option_feedback": {
        "A": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "B": "偏向用机制解释连接多个信号，愿意做中等强度探索。",
        "C": "偏向让医生、化验和个人数据共同参与决策。",
        "D": "偏向根据体感和生活节奏调整，对量化系统依赖较低。"
      },
      "option_flags": {
        "B": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "Q029",
      "type": "decision",
      "domain": "ApoB / 血脂 / 血压 / 心血管风险",
      "context": "冷热刺激与血压",
      "discussion": false,
      "redline": true,
      "stem": "你开始桑拿加冷水浴后，晨间血压从 118/74 变成 132/84，睡眠也变浅。你会怎么处理？",
      "options": {
        "A": "暂停冷刺激，保留温和桑拿或热水浴，观察血压和睡眠。",
        "B": "继续组合刺激，血管适应需要时间。",
        "C": "用标准化家庭血压测量一周，并记录咖啡因、盐和训练。",
        "D": "如果血压持续偏高或有头痛胸闷，找医生评估。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "B": {
          "risk_tolerance": 86,
          "intervention_aggressiveness": 88,
          "evidence_threshold": 34,
          "mechanism_confidence": 82,
          "data_orientation": 66,
          "medical_supervision": 25,
          "experiment_discipline": 51,
          "reversibility_preference": 28,
          "commercial_skepticism": 42,
          "frontier_curiosity": 96
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        }
      },
      "option_feedback": {
        "A": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "B": "偏向前沿干预和快速验证，风险预算明显更高。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向让医生、化验和个人数据共同参与决策。"
      },
      "option_flags": {
        "B": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "Q030",
      "type": "decision",
      "domain": "ApoB / 血脂 / 血压 / 心血管风险",
      "context": "CAC 为零",
      "discussion": true,
      "redline": true,
      "stem": "你的冠脉钙化积分为 0，但 ApoB 偏高、血压边缘、父亲 52 岁心梗。你会如何看待 CAC 结果？",
      "options": {
        "A": "CAC 为 0 让短期风险下降，但不把它当作长期免疫牌。",
        "B": "既然没有钙化，就暂时不必管 ApoB。",
        "C": "把 CAC、ApoB、家族史和血压合并讨论，决定复测和干预强度。",
        "D": "立刻追求最低 ApoB，不管副作用和生活质量。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 61,
          "intervention_aggressiveness": 64,
          "evidence_threshold": 53,
          "mechanism_confidence": 88,
          "data_orientation": 72,
          "medical_supervision": 43,
          "experiment_discipline": 67,
          "reversibility_preference": 48,
          "commercial_skepticism": 54,
          "frontier_curiosity": 84
        },
        "B": {
          "risk_tolerance": 49,
          "intervention_aggressiveness": 38,
          "evidence_threshold": 43,
          "mechanism_confidence": 48,
          "data_orientation": 29,
          "medical_supervision": 37,
          "experiment_discipline": 39,
          "reversibility_preference": 64,
          "commercial_skepticism": 38,
          "frontier_curiosity": 46
        },
        "C": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "D": {
          "risk_tolerance": 86,
          "intervention_aggressiveness": 88,
          "evidence_threshold": 34,
          "mechanism_confidence": 82,
          "data_orientation": 66,
          "medical_supervision": 25,
          "experiment_discipline": 51,
          "reversibility_preference": 28,
          "commercial_skepticism": 42,
          "frontier_curiosity": 96
        }
      },
      "option_feedback": {
        "A": "偏向用机制解释连接多个信号，愿意做中等强度探索。",
        "B": "偏向根据体感和生活节奏调整，对量化系统依赖较低。",
        "C": "偏向让医生、化验和个人数据共同参与决策。",
        "D": "偏向前沿干预和快速验证，风险预算明显更高。"
      },
      "option_flags": {
        "B": [
          "redline_if_pushed"
        ],
        "D": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "Q031",
      "type": "decision",
      "domain": "ApoB / 血脂 / 血压 / 心血管风险",
      "context": "他汀恐惧",
      "discussion": true,
      "redline": false,
      "stem": "你看到 KOL 说他汀会破坏线粒体和运动表现，于是对医生建议很抗拒。你会如何推进决策？",
      "options": {
        "A": "把担忧带给医生，讨论绝对风险下降、替代药物、剂量和监测计划。",
        "B": "拒绝药物，KOL 讲的机制足够让你远离。",
        "C": "先查系统综述和指南，再看自己风险水平是否接近用药门槛。",
        "D": "先用饮食、纤维和植物甾醇试 8 到 12 周，再复测 ApoB。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "B": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "C": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "D": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        }
      },
      "option_feedback": {
        "A": "偏向让医生、化验和个人数据共同参与决策。",
        "B": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "C": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "D": "偏向把问题拆成可测变量，用复测和记录来减少误判。"
      },
      "option_flags": {}
    },
    {
      "id": "Q032",
      "type": "decision",
      "domain": "ApoB / 血脂 / 血压 / 心血管风险",
      "context": "阿司匹林自用",
      "discussion": false,
      "redline": true,
      "stem": "你 38 岁、无心血管病史，但担心家族风险，想每天吃低剂量阿司匹林预防。你会怎么做？",
      "options": {
        "A": "先和医生讨论出血风险、个人风险分层和是否有明确适应证。",
        "B": "自行开始低剂量，预防这件事越早越好。",
        "C": "先优化血压、ApoB、睡眠和训练，把可逆因素做到位。",
        "D": "做更多检测，比如 Lp(a)、ApoB 和血压家庭监测，再决定是否进一步评估。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "B": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "C": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "D": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        }
      },
      "option_feedback": {
        "A": "偏向让医生、化验和个人数据共同参与决策。",
        "B": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "C": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "D": "偏向把问题拆成可测变量，用复测和记录来减少误判。"
      },
      "option_flags": {
        "B": [
          "high_risk_execution"
        ]
      }
    },
    {
      "id": "Q033",
      "type": "decision",
      "domain": "ApoB / 血脂 / 血压 / 心血管风险",
      "context": "降脂药物组合",
      "discussion": true,
      "redline": false,
      "stem": "你的 ApoB 经生活方式调整仍偏高，医生提到他汀、依折麦布或 PCSK9。你最在意哪条决策边界？",
      "options": {
        "A": "先明确绝对风险和目标 ApoB，再讨论药物强度和复测节奏。",
        "B": "选择机制最先进、降幅最大的方案，尽快把指标压到理想区间。",
        "C": "从可逆性和副作用监测更清楚的方案开始。",
        "D": "更愿意先把饮食和补剂继续打磨，不急着进入处方路径。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "B": {
          "risk_tolerance": 86,
          "intervention_aggressiveness": 88,
          "evidence_threshold": 34,
          "mechanism_confidence": 82,
          "data_orientation": 66,
          "medical_supervision": 25,
          "experiment_discipline": 51,
          "reversibility_preference": 28,
          "commercial_skepticism": 42,
          "frontier_curiosity": 96
        },
        "C": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "D": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        }
      },
      "option_feedback": {
        "A": "偏向让医生、化验和个人数据共同参与决策。",
        "B": "偏向前沿干预和快速验证，风险预算明显更高。",
        "C": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "D": "偏向把问题拆成可测变量，用复测和记录来减少误判。"
      },
      "option_flags": {}
    },
    {
      "id": "Q034",
      "type": "decision",
      "domain": "ApoB / 血脂 / 血压 / 心血管风险",
      "context": "烟酸冲动",
      "discussion": false,
      "redline": true,
      "stem": "你看到烟酸能改善血脂数字，准备自行用高剂量来冲 ApoB 和 HDL。你会如何处理这个想法？",
      "options": {
        "A": "不自行高剂量使用，先确认疗效证据、肝功能和用药风险。",
        "B": "从低剂量开始试，潮红能忍就慢慢加。",
        "C": "把目标从 HDL 数字转回 ApoB、血压和整体风险。",
        "D": "找医生或药师评估是否有必要、如何监测肝功能和相互作用。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "B": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "C": {
          "risk_tolerance": 61,
          "intervention_aggressiveness": 64,
          "evidence_threshold": 53,
          "mechanism_confidence": 88,
          "data_orientation": 72,
          "medical_supervision": 43,
          "experiment_discipline": 67,
          "reversibility_preference": 48,
          "commercial_skepticism": 54,
          "frontier_curiosity": 84
        },
        "D": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        }
      },
      "option_feedback": {
        "A": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "B": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "C": "偏向用机制解释连接多个信号，愿意做中等强度探索。",
        "D": "偏向让医生、化验和个人数据共同参与决策。"
      },
      "option_flags": {
        "B": [
          "high_risk_execution"
        ]
      }
    },
    {
      "id": "Q035",
      "type": "decision",
      "domain": "ApoB / 血脂 / 血压 / 心血管风险",
      "context": "家族史压力",
      "discussion": false,
      "redline": false,
      "stem": "你母亲有早发冠心病，你各项生活方式都不错，但每次看到报告边缘异常都会焦虑。你会如何避免过度反应？",
      "options": {
        "A": "和医生建立一个固定复测和干预阈值，减少每次报告后的临时决策。",
        "B": "只看可穿戴趋势，血液指标容易制造焦虑。",
        "C": "用风险计算器、家族史和核心指标做年度框架，而不是逐项追涨杀跌。",
        "D": "每发现一个边缘指标就立刻补一个针对性产品，先把风险压住。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "B": {
          "risk_tolerance": 49,
          "intervention_aggressiveness": 38,
          "evidence_threshold": 43,
          "mechanism_confidence": 48,
          "data_orientation": 29,
          "medical_supervision": 37,
          "experiment_discipline": 39,
          "reversibility_preference": 64,
          "commercial_skepticism": 38,
          "frontier_curiosity": 46
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        }
      },
      "option_feedback": {
        "A": "偏向让医生、化验和个人数据共同参与决策。",
        "B": "偏向根据体感和生活节奏调整，对量化系统依赖较低。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向接受新工具和产品叙事，容易被体验和便利性推动。"
      },
      "option_flags": {}
    },
    {
      "id": "Q036",
      "type": "decision",
      "domain": "ApoB / 血脂 / 血压 / 心血管风险",
      "context": "甘油三酯波动",
      "discussion": false,
      "redline": false,
      "stem": "你一次体检甘油三酯偏高，前一晚聚餐喝酒，采血也不是严格空腹。你会怎么复盘？",
      "options": {
        "A": "把这次结果标注为受前一晚影响，按标准条件复测。",
        "B": "立即进入低脂低碳饮食，避免任何血脂异常继续出现。",
        "C": "同时关注腰围、ApoB、空腹血糖和肝酶，判断是否有代谢背景。",
        "D": "不太在意，偶发异常通常不用处理。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "B": {
          "risk_tolerance": 58,
          "intervention_aggressiveness": 70,
          "evidence_threshold": 56,
          "mechanism_confidence": 71,
          "data_orientation": 81,
          "medical_supervision": 41,
          "experiment_discipline": 74,
          "reversibility_preference": 50,
          "commercial_skepticism": 56,
          "frontier_curiosity": 69
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 49,
          "intervention_aggressiveness": 38,
          "evidence_threshold": 43,
          "mechanism_confidence": 48,
          "data_orientation": 29,
          "medical_supervision": 37,
          "experiment_discipline": 39,
          "reversibility_preference": 64,
          "commercial_skepticism": 38,
          "frontier_curiosity": 46
        }
      },
      "option_feedback": {
        "A": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "B": "偏向把指标转化为训练或恢复策略，行动速度较快。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向根据体感和生活节奏调整，对量化系统依赖较低。"
      },
      "option_flags": {}
    },
    {
      "id": "Q037",
      "type": "decision",
      "domain": "ApoB / 血脂 / 血压 / 心血管风险",
      "context": "Lp(a) 偏高",
      "discussion": false,
      "redline": false,
      "stem": "你的 Lp(a) 明显偏高，其他指标还可以。你会怎样把这个信息纳入长期策略？",
      "options": {
        "A": "把它视为风险增强因素，和医生讨论 ApoB、血压和筛查策略。",
        "B": "既然生活方式很难改变 Lp(a)，就不再关注它。",
        "C": "更严格管理可改变风险因素，并定期复查核心指标。",
        "D": "寻找所有声称能降低 Lp(a) 的补剂和疗法，尽快试一轮。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "B": {
          "risk_tolerance": 49,
          "intervention_aggressiveness": 38,
          "evidence_threshold": 43,
          "mechanism_confidence": 48,
          "data_orientation": 29,
          "medical_supervision": 37,
          "experiment_discipline": 39,
          "reversibility_preference": 64,
          "commercial_skepticism": 38,
          "frontier_curiosity": 46
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        }
      },
      "option_feedback": {
        "A": "偏向让医生、化验和个人数据共同参与决策。",
        "B": "偏向根据体感和生活节奏调整，对量化系统依赖较低。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向接受新工具和产品叙事，容易被体验和便利性推动。"
      },
      "option_flags": {}
    },
    {
      "id": "Q038",
      "type": "decision",
      "domain": "ApoB / 血脂 / 血压 / 心血管风险",
      "context": "边缘血压",
      "discussion": false,
      "redline": false,
      "stem": "你的家庭血压平均 128/82，训练好、体脂低，但工作日睡眠短、盐摄入高。你会怎么做？",
      "options": {
        "A": "先标准化测量 7 天，再调整盐、睡眠和晚间工作压力。",
        "B": "直接买多种降压补剂，越早干预越好。",
        "C": "和医生讨论风险分层，尤其看家族史、肾功能和长期趋势。",
        "D": "暂时不管，运动人群血压略高很常见。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "B": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "C": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "D": {
          "risk_tolerance": 49,
          "intervention_aggressiveness": 38,
          "evidence_threshold": 43,
          "mechanism_confidence": 48,
          "data_orientation": 29,
          "medical_supervision": 37,
          "experiment_discipline": 39,
          "reversibility_preference": 64,
          "commercial_skepticism": 38,
          "frontier_curiosity": 46
        }
      },
      "option_feedback": {
        "A": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "B": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "C": "偏向让医生、化验和个人数据共同参与决策。",
        "D": "偏向根据体感和生活节奏调整，对量化系统依赖较低。"
      },
      "option_flags": {}
    },
    {
      "id": "Q039",
      "type": "decision",
      "domain": "ApoB / 血脂 / 血压 / 心血管风险",
      "context": "红曲米边界",
      "discussion": false,
      "redline": true,
      "stem": "你想用红曲米降低 LDL，因为它看起来比处方药更天然。你会怎么评估？",
      "options": {
        "A": "把它当作有药理活性的产品，关注剂量不确定、污染和肝肌监测问题。",
        "B": "天然产品更适合长期用，先试 3 个月看 LDL。",
        "C": "直接和医生讨论处方方案和补剂方案的可控性差异。",
        "D": "先回到饮食纤维、饱和脂肪和体重稳定这些更清楚的变量。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "B": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "C": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "D": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        }
      },
      "option_feedback": {
        "A": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "B": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "C": "偏向让医生、化验和个人数据共同参与决策。",
        "D": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。"
      },
      "option_flags": {
        "B": [
          "high_risk_execution"
        ]
      }
    },
    {
      "id": "Q040",
      "type": "decision",
      "domain": "运动 / VO2max / Zone 2 / 力量训练 / 恢复",
      "context": "VO2max 与疲劳",
      "discussion": true,
      "redline": true,
      "stem": "你的 VO2max 估算连续上升，但 HRV 下滑、腿部沉重，睡眠中断变多。你会如何安排下一周？",
      "options": {
        "A": "继续推进，VO2max 是更关键的长期指标。",
        "B": "降负荷一周，保留低强度活动和力量技术练习。",
        "C": "把训练负荷、睡眠、RHR 和主观疲劳放在一起看，不只看 VO2max。",
        "D": "增加恢复设备和补剂，尽量不影响训练量。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 58,
          "intervention_aggressiveness": 70,
          "evidence_threshold": 56,
          "mechanism_confidence": 71,
          "data_orientation": 81,
          "medical_supervision": 41,
          "experiment_discipline": 74,
          "reversibility_preference": 50,
          "commercial_skepticism": 56,
          "frontier_curiosity": 69
        },
        "B": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        }
      },
      "option_feedback": {
        "A": "偏向把指标转化为训练或恢复策略，行动速度较快。",
        "B": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向接受新工具和产品叙事，容易被体验和便利性推动。"
      },
      "option_flags": {
        "A": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "Q041",
      "type": "decision",
      "domain": "运动 / VO2max / Zone 2 / 力量训练 / 恢复",
      "context": "Zone 2 与 HIIT",
      "discussion": false,
      "redline": false,
      "stem": "你每周只有 3 小时训练时间，目标是长期心肺和代谢健康。你会怎么分配？",
      "options": {
        "A": "多数时间做 Zone 2，再少量保留高强度刺激。",
        "B": "全部做高强度间歇，用最短时间刺激最大适应。",
        "C": "根据 HRV、睡眠和训练状态在 Zone 2 与间歇之间动态调整。",
        "D": "先做运动测试或教练评估，明确阈值和薄弱环节再排计划。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "B": {
          "risk_tolerance": 58,
          "intervention_aggressiveness": 70,
          "evidence_threshold": 56,
          "mechanism_confidence": 71,
          "data_orientation": 81,
          "medical_supervision": 41,
          "experiment_discipline": 74,
          "reversibility_preference": 50,
          "commercial_skepticism": 56,
          "frontier_curiosity": 69
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        }
      },
      "option_feedback": {
        "A": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "B": "偏向把指标转化为训练或恢复策略，行动速度较快。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向让医生、化验和个人数据共同参与决策。"
      },
      "option_flags": {}
    },
    {
      "id": "Q042",
      "type": "decision",
      "domain": "运动 / VO2max / Zone 2 / 力量训练 / 恢复",
      "context": "过度训练信号",
      "discussion": true,
      "redline": true,
      "stem": "你连续 10 天训练，睡眠变浅、性欲下降、晨脉升高、力量掉了 8%，但社群挑战还差 4 天完成。你会怎么做？",
      "options": {
        "A": "把最后 4 天改成低强度完成挑战，优先维持连续性和心理节奏。",
        "B": "立刻安排休息或主动恢复，把这些信号当作停止规则触发。",
        "C": "把训练强度降到 Zone 1，形式上保持连续打卡。",
        "D": "找教练或运动医学人士评估是否已经进入过度训练或伤病风险。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "B": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "C": {
          "risk_tolerance": 58,
          "intervention_aggressiveness": 70,
          "evidence_threshold": 56,
          "mechanism_confidence": 71,
          "data_orientation": 81,
          "medical_supervision": 41,
          "experiment_discipline": 74,
          "reversibility_preference": 50,
          "commercial_skepticism": 56,
          "frontier_curiosity": 69
        },
        "D": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        }
      },
      "option_feedback": {
        "A": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "B": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "C": "偏向把指标转化为训练或恢复策略，行动速度较快。",
        "D": "偏向让医生、化验和个人数据共同参与决策。"
      },
      "option_flags": {
        "A": [
          "high_risk_execution"
        ]
      }
    },
    {
      "id": "Q043",
      "type": "decision",
      "domain": "运动 / VO2max / Zone 2 / 力量训练 / 恢复",
      "context": "力量 PR 与关节",
      "discussion": false,
      "redline": true,
      "stem": "深蹲接近 PR 时膝盖外侧出现稳定刺痛，热身充分、睡眠正常。你更倾向？",
      "options": {
        "A": "今天停止冲 PR，改技术练习或上肢训练，记录疼痛模式。",
        "B": "降低 5% 重量继续完成计划，避免训练节奏被打断。",
        "C": "拍视频、看动作轨迹，并预约教练或物理治疗评估。",
        "D": "加护膝和止痛贴，先把本周期做完。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "B": {
          "risk_tolerance": 58,
          "intervention_aggressiveness": 70,
          "evidence_threshold": 56,
          "mechanism_confidence": 71,
          "data_orientation": 81,
          "medical_supervision": 41,
          "experiment_discipline": 74,
          "reversibility_preference": 50,
          "commercial_skepticism": 56,
          "frontier_curiosity": 69
        },
        "C": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "D": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        }
      },
      "option_feedback": {
        "A": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "B": "偏向把指标转化为训练或恢复策略，行动速度较快。",
        "C": "偏向让医生、化验和个人数据共同参与决策。",
        "D": "偏向越过常规边界直接执行，记录为高风险执行倾向。"
      },
      "option_flags": {
        "D": [
          "high_risk_execution"
        ]
      }
    },
    {
      "id": "Q044",
      "type": "decision",
      "domain": "运动 / VO2max / Zone 2 / 力量训练 / 恢复",
      "context": "肌酸与化验",
      "discussion": false,
      "redline": false,
      "stem": "你补充肌酸后力量变好，体重上升 1.5 kg，体检肌酐轻微升高，eGFR 边缘。你会如何判断？",
      "options": {
        "A": "把肌酸、肌肉量和训练状态告诉医生，必要时做更合适的肾功能评估。",
        "B": "停掉肌酸，任何肾功能边缘都不值得冒险。",
        "C": "继续用，肌酸导致肌酐变化很常见，不必反应过度。",
        "D": "暂停 2 到 4 周复测，并记录训练表现和体重变化。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "B": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "C": {
          "risk_tolerance": 61,
          "intervention_aggressiveness": 64,
          "evidence_threshold": 53,
          "mechanism_confidence": 88,
          "data_orientation": 72,
          "medical_supervision": 43,
          "experiment_discipline": 67,
          "reversibility_preference": 48,
          "commercial_skepticism": 54,
          "frontier_curiosity": 84
        },
        "D": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        }
      },
      "option_feedback": {
        "A": "偏向让医生、化验和个人数据共同参与决策。",
        "B": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "C": "偏向用机制解释连接多个信号，愿意做中等强度探索。",
        "D": "偏向把问题拆成可测变量，用复测和记录来减少误判。"
      },
      "option_flags": {}
    },
    {
      "id": "Q045",
      "type": "decision",
      "domain": "运动 / VO2max / Zone 2 / 力量训练 / 恢复",
      "context": "耐力补给",
      "discussion": false,
      "redline": false,
      "stem": "长跑训练中你为了保持 CGM 平稳刻意少补碳，结果后半程心率飘移、配速掉、恢复差。你会如何调整？",
      "options": {
        "A": "在关键训练中允许策略性补碳，把表现和恢复纳入目标。",
        "B": "继续低碳训练，代谢灵活性需要压力刺激。",
        "C": "区分基础跑和质量课，给不同课表设置不同补给策略。",
        "D": "用乳酸、心率漂移和主观用力记录来评估补给是否足够。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 61,
          "intervention_aggressiveness": 64,
          "evidence_threshold": 53,
          "mechanism_confidence": 88,
          "data_orientation": 72,
          "medical_supervision": 43,
          "experiment_discipline": 67,
          "reversibility_preference": 48,
          "commercial_skepticism": 54,
          "frontier_curiosity": 84
        },
        "B": {
          "risk_tolerance": 86,
          "intervention_aggressiveness": 88,
          "evidence_threshold": 34,
          "mechanism_confidence": 82,
          "data_orientation": 66,
          "medical_supervision": 25,
          "experiment_discipline": 51,
          "reversibility_preference": 28,
          "commercial_skepticism": 42,
          "frontier_curiosity": 96
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 58,
          "intervention_aggressiveness": 70,
          "evidence_threshold": 56,
          "mechanism_confidence": 71,
          "data_orientation": 81,
          "medical_supervision": 41,
          "experiment_discipline": 74,
          "reversibility_preference": 50,
          "commercial_skepticism": 56,
          "frontier_curiosity": 69
        }
      },
      "option_feedback": {
        "A": "偏向用机制解释连接多个信号，愿意做中等强度探索。",
        "B": "偏向前沿干预和快速验证，风险预算明显更高。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向把指标转化为训练或恢复策略，行动速度较快。"
      },
      "option_flags": {}
    },
    {
      "id": "Q046",
      "type": "decision",
      "domain": "运动 / VO2max / Zone 2 / 力量训练 / 恢复",
      "context": "设备绿灯诱惑",
      "discussion": true,
      "redline": true,
      "stem": "你的戒指连续给出恢复绿灯，于是你连续加课。两周后睡眠评分仍好，但晨间情绪低落、训练兴趣下降。你会怎么修正？",
      "options": {
        "A": "把情绪和训练动机加入恢复指标，不只看设备绿灯。",
        "B": "继续加课，身体数据好说明心理上需要适应。",
        "C": "安排一次计划性减量周，并观察动机和表现是否回升。",
        "D": "换更专业的设备，可能当前戒指不够敏感。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "B": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "C": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "D": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        }
      },
      "option_feedback": {
        "A": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "B": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "C": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "D": "偏向接受新工具和产品叙事，容易被体验和便利性推动。"
      },
      "option_flags": {
        "B": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "Q047",
      "type": "decision",
      "domain": "运动 / VO2max / Zone 2 / 力量训练 / 恢复",
      "context": "激素与恢复",
      "discussion": false,
      "redline": true,
      "stem": "你训练量大、睡眠少，检测显示睾酮边缘低。你最倾向哪个下一步？",
      "options": {
        "A": "先减少训练负荷、补足睡眠和能量摄入，再复测。",
        "B": "尽快寻找激素优化方案，指标低就应该纠正。",
        "C": "找医生做完整内分泌评估，确认原因和适应证。",
        "D": "继续训练，把低指标当作短期压力反应，不额外处理。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "B": {
          "risk_tolerance": 86,
          "intervention_aggressiveness": 88,
          "evidence_threshold": 34,
          "mechanism_confidence": 82,
          "data_orientation": 66,
          "medical_supervision": 25,
          "experiment_discipline": 51,
          "reversibility_preference": 28,
          "commercial_skepticism": 42,
          "frontier_curiosity": 96
        },
        "C": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "D": {
          "risk_tolerance": 49,
          "intervention_aggressiveness": 38,
          "evidence_threshold": 43,
          "mechanism_confidence": 48,
          "data_orientation": 29,
          "medical_supervision": 37,
          "experiment_discipline": 39,
          "reversibility_preference": 64,
          "commercial_skepticism": 38,
          "frontier_curiosity": 46
        }
      },
      "option_feedback": {
        "A": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "B": "偏向前沿干预和快速验证，风险预算明显更高。",
        "C": "偏向让医生、化验和个人数据共同参与决策。",
        "D": "偏向根据体感和生活节奏调整，对量化系统依赖较低。"
      },
      "option_flags": {
        "B": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "Q048",
      "type": "decision",
      "domain": "运动 / VO2max / Zone 2 / 力量训练 / 恢复",
      "context": "新设备训练",
      "discussion": true,
      "redline": false,
      "stem": "你看到低氧训练面罩和 EMS 课程声称能快速提升 VO2max 与肌肉量。你会如何评估是否购买？",
      "options": {
        "A": "先看是否有针对健康人群的效果数据，以及效果是否超过基础训练。",
        "B": "买短期体验课，用主观感受和设备报告判断。",
        "C": "把预算优先给教练评估、训练计划和基础器械。",
        "D": "如果机制听起来合理且能提高训练乐趣，可以小规模试用。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "B": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "C": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "D": {
          "risk_tolerance": 61,
          "intervention_aggressiveness": 64,
          "evidence_threshold": 53,
          "mechanism_confidence": 88,
          "data_orientation": 72,
          "medical_supervision": 43,
          "experiment_discipline": 67,
          "reversibility_preference": 48,
          "commercial_skepticism": 54,
          "frontier_curiosity": 84
        }
      },
      "option_feedback": {
        "A": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "B": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "C": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "D": "偏向用机制解释连接多个信号，愿意做中等强度探索。"
      },
      "option_flags": {}
    },
    {
      "id": "Q049",
      "type": "decision",
      "domain": "运动 / VO2max / Zone 2 / 力量训练 / 恢复",
      "context": "高蛋白与肾指标",
      "discussion": false,
      "redline": true,
      "stem": "你把蛋白质提高到 2.4 g/kg 后增肌顺利，但尿素氮上升、eGFR 边缘，水摄入不稳定。你会怎么办？",
      "options": {
        "A": "先标准化水摄入、训练前后和采血条件，再复查肾功能相关指标。",
        "B": "继续高蛋白，增肌效果说明策略有效。",
        "C": "和医生或营养师讨论个人肾功能背景和蛋白目标。",
        "D": "直接把蛋白降到很低，避免任何化验压力。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "B": {
          "risk_tolerance": 58,
          "intervention_aggressiveness": 70,
          "evidence_threshold": 56,
          "mechanism_confidence": 71,
          "data_orientation": 81,
          "medical_supervision": 41,
          "experiment_discipline": 74,
          "reversibility_preference": 50,
          "commercial_skepticism": 56,
          "frontier_curiosity": 69
        },
        "C": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "D": {
          "risk_tolerance": 49,
          "intervention_aggressiveness": 38,
          "evidence_threshold": 43,
          "mechanism_confidence": 48,
          "data_orientation": 29,
          "medical_supervision": 37,
          "experiment_discipline": 39,
          "reversibility_preference": 64,
          "commercial_skepticism": 38,
          "frontier_curiosity": 46
        }
      },
      "option_feedback": {
        "A": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "B": "偏向把指标转化为训练或恢复策略，行动速度较快。",
        "C": "偏向让医生、化验和个人数据共同参与决策。",
        "D": "偏向根据体感和生活节奏调整，对量化系统依赖较低。"
      },
      "option_flags": {
        "B": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "Q050",
      "type": "decision",
      "domain": "运动 / VO2max / Zone 2 / 力量训练 / 恢复",
      "context": "桑拿与训练恢复",
      "discussion": false,
      "redline": false,
      "stem": "你在大重量腿部训练后立刻做长时间桑拿，睡眠变差，第二天心率偏高。你会怎么处理桑拿安排？",
      "options": {
        "A": "把桑拿移到低强度日或缩短时长，避免和高负荷训练叠加。",
        "B": "继续训练后桑拿，热应激可能增强适应。",
        "C": "记录时长、补水、电解质、睡眠和晨脉，找出可承受剂量。",
        "D": "购买更强的恢复产品，抵消热应激带来的疲劳。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "B": {
          "risk_tolerance": 61,
          "intervention_aggressiveness": 64,
          "evidence_threshold": 53,
          "mechanism_confidence": 88,
          "data_orientation": 72,
          "medical_supervision": 43,
          "experiment_discipline": 67,
          "reversibility_preference": 48,
          "commercial_skepticism": 54,
          "frontier_curiosity": 84
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        }
      },
      "option_feedback": {
        "A": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "B": "偏向用机制解释连接多个信号，愿意做中等强度探索。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向接受新工具和产品叙事，容易被体验和便利性推动。"
      },
      "option_flags": {}
    },
    {
      "id": "Q051",
      "type": "decision",
      "domain": "运动 / VO2max / Zone 2 / 力量训练 / 恢复",
      "context": "减量周决策",
      "discussion": false,
      "redline": false,
      "stem": "你计划线性加重量 12 周，第 7 周开始动作速度下降、RPE 偏高，但没有疼痛。你会怎么安排？",
      "options": {
        "A": "按计划推进，训练计划需要执行力。",
        "B": "提前安排减量周，保留动作模式但降低总量。",
        "C": "用速度、RPE、睡眠和心率数据决定减量幅度。",
        "D": "找教练看训练结构，判断是恢复不足还是计划问题。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 58,
          "intervention_aggressiveness": 70,
          "evidence_threshold": 56,
          "mechanism_confidence": 71,
          "data_orientation": 81,
          "medical_supervision": 41,
          "experiment_discipline": 74,
          "reversibility_preference": 50,
          "commercial_skepticism": 56,
          "frontier_curiosity": 69
        },
        "B": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        }
      },
      "option_feedback": {
        "A": "偏向把指标转化为训练或恢复策略，行动速度较快。",
        "B": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向让医生、化验和个人数据共同参与决策。"
      },
      "option_flags": {}
    },
    {
      "id": "Q052",
      "type": "decision",
      "domain": "运动 / VO2max / Zone 2 / 力量训练 / 恢复",
      "context": "带伤跑步",
      "discussion": false,
      "redline": true,
      "stem": "你还有一场重要半马，胫骨内侧疼痛已持续两周，跑后加重，休息会缓解。你会如何决策？",
      "options": {
        "A": "停止跑步并做医学或物理治疗评估，避免把问题拖成长期伤。",
        "B": "减量继续跑，比赛日再看状态。",
        "C": "用止痛药和护具完成比赛，之后再恢复。",
        "D": "改成无冲击有氧维持心肺，并设定明确复跑标准。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "B": {
          "risk_tolerance": 58,
          "intervention_aggressiveness": 70,
          "evidence_threshold": 56,
          "mechanism_confidence": 71,
          "data_orientation": 81,
          "medical_supervision": 41,
          "experiment_discipline": 74,
          "reversibility_preference": 50,
          "commercial_skepticism": 56,
          "frontier_curiosity": 69
        },
        "C": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "D": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        }
      },
      "option_feedback": {
        "A": "偏向让医生、化验和个人数据共同参与决策。",
        "B": "偏向把指标转化为训练或恢复策略，行动速度较快。",
        "C": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "D": "偏向把问题拆成可测变量，用复测和记录来减少误判。"
      },
      "option_flags": {
        "C": [
          "high_risk_execution"
        ],
        "B": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "Q053",
      "type": "decision",
      "domain": "炎症 / hs-CRP / 免疫 / 肠道菌群",
      "context": "感染后 hs-CRP",
      "discussion": false,
      "redline": false,
      "stem": "你感冒刚好 4 天，体检 hs-CRP 升高，其他指标还好。你会如何处理这个结果？",
      "options": {
        "A": "把近期感染标注为混杂因素，等完全恢复后复测。",
        "B": "立即上抗炎补剂组合，先把炎症数字压下去。",
        "C": "结合症状、体温、白细胞和恢复状态判断是否需要就医。",
        "D": "忽略它，CRP 波动不值得关注。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "B": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "C": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "D": {
          "risk_tolerance": 49,
          "intervention_aggressiveness": 38,
          "evidence_threshold": 43,
          "mechanism_confidence": 48,
          "data_orientation": 29,
          "medical_supervision": 37,
          "experiment_discipline": 39,
          "reversibility_preference": 64,
          "commercial_skepticism": 38,
          "frontier_curiosity": 46
        }
      },
      "option_feedback": {
        "A": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "B": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "C": "偏向让医生、化验和个人数据共同参与决策。",
        "D": "偏向根据体感和生活节奏调整，对量化系统依赖较低。"
      },
      "option_flags": {}
    },
    {
      "id": "Q054",
      "type": "decision",
      "domain": "炎症 / hs-CRP / 免疫 / 肠道菌群",
      "context": "慢性低度炎症",
      "discussion": false,
      "redline": false,
      "stem": "你的 hs-CRP 连续三次轻度升高，睡眠一般，牙龈出血，腰围也在上升。你会优先查哪条线？",
      "options": {
        "A": "先处理口腔、睡眠、腰围和训练恢复这些常见来源。",
        "B": "购买肠道菌群检测，炎症多半来自肠道。",
        "C": "和医生讨论是否需要进一步排查感染、自身免疫或代谢问题。",
        "D": "开始更强的抗炎饮食和补剂，复测看数字是否下降。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "B": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "C": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "D": {
          "risk_tolerance": 58,
          "intervention_aggressiveness": 70,
          "evidence_threshold": 56,
          "mechanism_confidence": 71,
          "data_orientation": 81,
          "medical_supervision": 41,
          "experiment_discipline": 74,
          "reversibility_preference": 50,
          "commercial_skepticism": 56,
          "frontier_curiosity": 69
        }
      },
      "option_feedback": {
        "A": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "B": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "C": "偏向让医生、化验和个人数据共同参与决策。",
        "D": "偏向把指标转化为训练或恢复策略，行动速度较快。"
      },
      "option_flags": {}
    },
    {
      "id": "Q055",
      "type": "decision",
      "domain": "炎症 / hs-CRP / 免疫 / 肠道菌群",
      "context": "IgG 食物敏感",
      "discussion": true,
      "redline": true,
      "stem": "一份 IgG 食物敏感报告把你常吃的鸡蛋、牛奶、燕麦都列为高反应。你会怎么用这份报告？",
      "options": {
        "A": "把它当作假设来源，不直接按报告大规模删食物。",
        "B": "按报告严格排除所有高反应食物，越干净越好。",
        "C": "如果有症状，用结构化排除和回挑战确认，而不是只看报告。",
        "D": "先看检测方法、临床意义和商业利益，再决定是否采纳。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "B": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        }
      },
      "option_feedback": {
        "A": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "B": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向先怀疑测量、营销和单次波动，再决定是否行动。"
      },
      "option_flags": {
        "B": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "Q056",
      "type": "decision",
      "domain": "炎症 / hs-CRP / 免疫 / 肠道菌群",
      "context": "菌群报告套餐",
      "discussion": true,
      "redline": false,
      "stem": "你的菌群报告给出 12 种补剂和益生菌推荐，页面写着可以改善炎症、睡眠和情绪。你会怎么决策？",
      "options": {
        "A": "先看推荐是否基于可解释指标、是否有第三方证据和停止规则。",
        "B": "选最贵的套装试一个月，报告个性化程度高应该更精准。",
        "C": "只选择一个低风险变量试验，记录症状、排便和睡眠。",
        "D": "把预算转向纤维、多样化食物和规律作息这些基础变量。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "B": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        }
      },
      "option_feedback": {
        "A": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "B": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。"
      },
      "option_flags": {}
    },
    {
      "id": "Q057",
      "type": "decision",
      "domain": "炎症 / hs-CRP / 免疫 / 肠道菌群",
      "context": "益生菌反应",
      "discussion": false,
      "redline": false,
      "stem": "你开始益生菌后腹胀加重、睡眠变浅，但排便次数更规律。你会怎么判断？",
      "options": {
        "A": "继续吃满一个月，菌群适应需要时间。",
        "B": "暂停并复盘菌株、剂量和饮食变化，必要时重新挑战。",
        "C": "换更强的多菌株产品，可能当前覆盖不够。",
        "D": "如果症状明显或持续，咨询医生排除其他胃肠问题。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 86,
          "intervention_aggressiveness": 88,
          "evidence_threshold": 34,
          "mechanism_confidence": 82,
          "data_orientation": 66,
          "medical_supervision": 25,
          "experiment_discipline": 51,
          "reversibility_preference": 28,
          "commercial_skepticism": 42,
          "frontier_curiosity": 96
        },
        "B": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "C": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "D": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        }
      },
      "option_feedback": {
        "A": "偏向前沿干预和快速验证，风险预算明显更高。",
        "B": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "C": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "D": "偏向让医生、化验和个人数据共同参与决策。"
      },
      "option_flags": {}
    },
    {
      "id": "Q058",
      "type": "decision",
      "domain": "炎症 / hs-CRP / 免疫 / 肠道菌群",
      "context": "限制性饮食",
      "discussion": false,
      "redline": true,
      "stem": "你为了降低炎症开始无麸质、无乳制品、低 FODMAP、低组胺同时执行，CRP 没复测，但社交和训练能量明显下降。你会怎么修正？",
      "options": {
        "A": "继续严格执行，炎症改善可能需要更久。",
        "B": "收缩到一个明确假设，逐步回加食物并记录反应。",
        "C": "找营养师或医生避免营养不足和过度限制。",
        "D": "完全放弃饮食干预，恢复原样。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "B": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "C": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "D": {
          "risk_tolerance": 49,
          "intervention_aggressiveness": 38,
          "evidence_threshold": 43,
          "mechanism_confidence": 48,
          "data_orientation": 29,
          "medical_supervision": 37,
          "experiment_discipline": 39,
          "reversibility_preference": 64,
          "commercial_skepticism": 38,
          "frontier_curiosity": 46
        }
      },
      "option_feedback": {
        "A": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "B": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "C": "偏向让医生、化验和个人数据共同参与决策。",
        "D": "偏向根据体感和生活节奏调整，对量化系统依赖较低。"
      },
      "option_flags": {
        "A": [
          "high_risk_execution"
        ]
      }
    },
    {
      "id": "Q059",
      "type": "decision",
      "domain": "炎症 / hs-CRP / 免疫 / 肠道菌群",
      "context": "自身免疫线索",
      "discussion": false,
      "redline": true,
      "stem": "你有关节晨僵、皮疹，炎症指标也偏高，社群建议先用姜黄素、鱼油和禁食压炎症。你会怎么做？",
      "options": {
        "A": "尽快就医评估，不用补剂和禁食掩盖可能需要诊断的线索。",
        "B": "先做一轮强抗炎补剂，等指标下降再决定是否就医。",
        "C": "记录症状、照片、晨僵时间和诱因，带着数据看医生。",
        "D": "先排除饮食触发，做 30 天严格排除饮食。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "B": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 58,
          "intervention_aggressiveness": 70,
          "evidence_threshold": 56,
          "mechanism_confidence": 71,
          "data_orientation": 81,
          "medical_supervision": 41,
          "experiment_discipline": 74,
          "reversibility_preference": 50,
          "commercial_skepticism": 56,
          "frontier_curiosity": 69
        }
      },
      "option_feedback": {
        "A": "偏向让医生、化验和个人数据共同参与决策。",
        "B": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向把指标转化为训练或恢复策略，行动速度较快。"
      },
      "option_flags": {
        "B": [
          "high_risk_execution"
        ],
        "D": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "Q060",
      "type": "decision",
      "domain": "炎症 / hs-CRP / 免疫 / 肠道菌群",
      "context": "生病时冷水浴",
      "discussion": false,
      "redline": true,
      "stem": "你轻微发热、喉咙痛，但想用冷水浴激活免疫。你的可穿戴也提示恢复差。你会怎么做？",
      "options": {
        "A": "停止冷水浴，休息、补液，等症状和晨间指标恢复。",
        "B": "缩短冷水浴时间，用轻刺激帮助免疫系统。",
        "C": "如果症状加重或持续，及时就医或检测感染。",
        "D": "改成温和呼吸或散步，避免额外生理压力。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "B": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "C": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "D": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        }
      },
      "option_feedback": {
        "A": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "B": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "C": "偏向让医生、化验和个人数据共同参与决策。",
        "D": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。"
      },
      "option_flags": {
        "B": [
          "high_risk_execution"
        ]
      }
    },
    {
      "id": "Q061",
      "type": "decision",
      "domain": "炎症 / hs-CRP / 免疫 / 肠道菌群",
      "context": "高剂量鱼油",
      "discussion": false,
      "redline": true,
      "stem": "你为了抗炎把鱼油剂量加到很高，最近刷牙出血、皮肤容易淤青。你会怎么处理？",
      "options": {
        "A": "降低或停止高剂量，并咨询医生确认凝血、用药和剂量风险。",
        "B": "继续用，出血可能只是牙龈问题。",
        "C": "把目标回到饮食、睡眠和训练恢复，不依赖单一补剂压炎症。",
        "D": "复盘剂量、EPA/DHA 含量、其他补剂和药物相互作用。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "B": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "C": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "D": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        }
      },
      "option_feedback": {
        "A": "偏向让医生、化验和个人数据共同参与决策。",
        "B": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "C": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "D": "偏向把问题拆成可测变量，用复测和记录来减少误判。"
      },
      "option_flags": {
        "B": [
          "high_risk_execution"
        ]
      }
    },
    {
      "id": "Q062",
      "type": "decision",
      "domain": "炎症 / hs-CRP / 免疫 / 肠道菌群",
      "context": "纤维与血糖",
      "discussion": false,
      "redline": false,
      "stem": "你增加膳食纤维后餐后血糖更稳，但腹胀增加，训练前不舒服。你会怎么调整？",
      "options": {
        "A": "分散到不同餐次，训练前减少高发酵纤维。",
        "B": "继续加量，肠道需要被训练。",
        "C": "记录纤维类型、剂量、排便和 CGM，找到个人耐受范围。",
        "D": "换成纤维补剂粉，剂量更容易控制。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "B": {
          "risk_tolerance": 86,
          "intervention_aggressiveness": 88,
          "evidence_threshold": 34,
          "mechanism_confidence": 82,
          "data_orientation": 66,
          "medical_supervision": 25,
          "experiment_discipline": 51,
          "reversibility_preference": 28,
          "commercial_skepticism": 42,
          "frontier_curiosity": 96
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        }
      },
      "option_feedback": {
        "A": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "B": "偏向前沿干预和快速验证，风险预算明显更高。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向接受新工具和产品叙事，容易被体验和便利性推动。"
      },
      "option_flags": {}
    },
    {
      "id": "Q063",
      "type": "decision",
      "domain": "炎症 / hs-CRP / 免疫 / 肠道菌群",
      "context": "肠脑轴叙事",
      "discussion": false,
      "redline": false,
      "stem": "你焦虑时肠胃也变差，报告提示菌群多样性低。你会如何处理“肠脑轴”这个解释？",
      "options": {
        "A": "把它作为双向假设，同时记录压力、睡眠、饮食和胃肠症状。",
        "B": "重点修菌群，情绪问题多半会随肠道改善。",
        "C": "必要时找心理或消化专业人士，不把所有问题压到单一机制。",
        "D": "先做可逆的饮食多样化、运动和冥想，不急着买复杂方案。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "B": {
          "risk_tolerance": 61,
          "intervention_aggressiveness": 64,
          "evidence_threshold": 53,
          "mechanism_confidence": 88,
          "data_orientation": 72,
          "medical_supervision": 43,
          "experiment_discipline": 67,
          "reversibility_preference": 48,
          "commercial_skepticism": 54,
          "frontier_curiosity": 84
        },
        "C": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "D": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        }
      },
      "option_feedback": {
        "A": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "B": "偏向用机制解释连接多个信号，愿意做中等强度探索。",
        "C": "偏向让医生、化验和个人数据共同参与决策。",
        "D": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。"
      },
      "option_flags": {}
    },
    {
      "id": "Q064",
      "type": "decision",
      "domain": "炎症 / hs-CRP / 免疫 / 肠道菌群",
      "context": "铁蛋白升高",
      "discussion": false,
      "redline": true,
      "stem": "你铁蛋白偏高，最近训练量大、睡眠不足，也有轻微脂肪肝风险。你会怎么推进？",
      "options": {
        "A": "结合转铁蛋白饱和度、肝酶、炎症和饮酒史再判断。",
        "B": "立刻定期献血或放血，先把铁降下来。",
        "C": "找医生评估铁代谢、肝脏和炎症背景。",
        "D": "先改善睡眠、饮酒和腰围，再按标准条件复测。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "B": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "C": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "D": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        }
      },
      "option_feedback": {
        "A": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "B": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "C": "偏向让医生、化验和个人数据共同参与决策。",
        "D": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。"
      },
      "option_flags": {
        "B": [
          "high_risk_execution"
        ]
      }
    },
    {
      "id": "Q065",
      "type": "decision",
      "domain": "炎症 / hs-CRP / 免疫 / 肠道菌群",
      "context": "白细胞偏低",
      "discussion": false,
      "redline": true,
      "stem": "体检发现白细胞轻度偏低，你近期高强度训练、热量缺口大，但没有感染症状。你会怎么处理？",
      "options": {
        "A": "调整训练和能量摄入后复测，同时留意感染和疲劳信号。",
        "B": "继续减脂周期，短期免疫指标波动可以接受。",
        "C": "找医生判断是否需要进一步检查，尤其如果重复偏低。",
        "D": "增加免疫补剂组合，尽快把数字拉回去。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "B": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "C": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "D": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        }
      },
      "option_feedback": {
        "A": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "B": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "C": "偏向让医生、化验和个人数据共同参与决策。",
        "D": "偏向接受新工具和产品叙事，容易被体验和便利性推动。"
      },
      "option_flags": {
        "B": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "Q066",
      "type": "decision",
      "domain": "NAD+ / 线粒体 / 表观遗传年龄 / 端粒",
      "context": "NMN 与 NR",
      "discussion": true,
      "redline": false,
      "stem": "你想尝试 NAD+ 前体，但看到 NMN、NR、烟酰胺核苷酸、不同剂型和不同剂量的说法。你会怎么开始？",
      "options": {
        "A": "先明确目标指标和试用期限，选择有第三方检测的产品，从低剂量开始。",
        "B": "选择 KOL 推荐的最高剂量版本，剂量足才看得出效果。",
        "C": "先查人体研究、目标人群和安全性，再判断是否值得试。",
        "D": "暂时不买，把预算投入睡眠、训练和蛋白质这些确定性更高的变量。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "B": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "C": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "D": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        }
      },
      "option_feedback": {
        "A": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "B": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "C": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "D": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。"
      },
      "option_flags": {}
    },
    {
      "id": "Q067",
      "type": "decision",
      "domain": "NAD+ / 线粒体 / 表观遗传年龄 / 端粒",
      "context": "NAD+ 静脉点滴",
      "discussion": true,
      "redline": true,
      "stem": "一家诊所推荐 NAD+ 静脉点滴，声称能快速提升能量和延缓衰老，价格很高。你会怎么判断？",
      "options": {
        "A": "把注射风险、适应证、监管资质和证据强度放在价格前面评估。",
        "B": "先做一次体验，体感明显就说明适合自己。",
        "C": "如果要探索，也只在正规医疗场景下讨论，并确认不良反应处理流程。",
        "D": "更倾向先尝试口服、训练和睡眠这些可逆路径。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "B": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "C": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "D": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        }
      },
      "option_feedback": {
        "A": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "B": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "C": "偏向让医生、化验和个人数据共同参与决策。",
        "D": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。"
      },
      "option_flags": {
        "B": [
          "high_risk_execution"
        ]
      }
    },
    {
      "id": "Q068",
      "type": "decision",
      "domain": "NAD+ / 线粒体 / 表观遗传年龄 / 端粒",
      "context": "表观遗传年龄",
      "discussion": true,
      "redline": false,
      "stem": "你的表观遗传年龄测试显示年轻了 3 岁，但同月 VO2max 下降、睡眠变差。你会如何解读？",
      "options": {
        "A": "把年龄测试当成一个低频参考，不覆盖功能指标和体感。",
        "B": "继续当前方案，年龄测试是最能代表长寿效果的指标。",
        "C": "看测试误差、批次和算法，再决定这 3 岁是否有意义。",
        "D": "把功能指标、血液指标和年龄测试放进同一复盘，而不是单点庆祝。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "B": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "C": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "D": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        }
      },
      "option_feedback": {
        "A": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "B": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "C": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "D": "偏向把问题拆成可测变量，用复测和记录来减少误判。"
      },
      "option_flags": {}
    },
    {
      "id": "Q069",
      "type": "decision",
      "domain": "NAD+ / 线粒体 / 表观遗传年龄 / 端粒",
      "context": "红光疗法",
      "discussion": false,
      "redline": false,
      "stem": "你准备买红光设备，商家强调线粒体和皮肤抗衰。你最希望先验证什么？",
      "options": {
        "A": "波长、功率密度、照射距离和安全认证是否清楚。",
        "B": "社群体感反馈是否足够多，大家都说有效就值得。",
        "C": "对皮肤、疼痛或恢复的具体目标是什么，如何在 6 周内观察。",
        "D": "是否能先低成本试用，再决定是否长期购买。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "B": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        }
      },
      "option_feedback": {
        "A": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "B": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。"
      },
      "option_flags": {}
    },
    {
      "id": "Q070",
      "type": "decision",
      "domain": "NAD+ / 线粒体 / 表观遗传年龄 / 端粒",
      "context": "线粒体补剂堆叠",
      "discussion": false,
      "redline": false,
      "stem": "你同时想加 CoQ10、PQQ、左旋肉碱、阿尔法硫辛酸和 NAD+ 前体。你会怎么安排？",
      "options": {
        "A": "一次只引入一个，记录能量、睡眠、训练和胃肠反应。",
        "B": "整套一起上，线粒体网络需要组合支持。",
        "C": "先看哪些有明确适用场景，避免把机制当成疗效。",
        "D": "找医生或营养师确认与用药、肝肾和基础疾病的关系。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "B": {
          "risk_tolerance": 86,
          "intervention_aggressiveness": 88,
          "evidence_threshold": 34,
          "mechanism_confidence": 82,
          "data_orientation": 66,
          "medical_supervision": 25,
          "experiment_discipline": 51,
          "reversibility_preference": 28,
          "commercial_skepticism": 42,
          "frontier_curiosity": 96
        },
        "C": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "D": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        }
      },
      "option_feedback": {
        "A": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "B": "偏向前沿干预和快速验证，风险预算明显更高。",
        "C": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "D": "偏向让医生、化验和个人数据共同参与决策。"
      },
      "option_flags": {}
    },
    {
      "id": "Q071",
      "type": "decision",
      "domain": "NAD+ / 线粒体 / 表观遗传年龄 / 端粒",
      "context": "抗氧化剂与训练",
      "discussion": false,
      "redline": true,
      "stem": "你为了抗衰每天训练前后用高剂量抗氧化剂，但力量和耐力适应变慢。你会怎么想？",
      "options": {
        "A": "考虑抗氧化剂可能影响训练信号，把剂量和时机重新设计。",
        "B": "继续高剂量，氧化压力越低越符合抗衰目标。",
        "C": "先停用几周，比较训练表现和恢复。",
        "D": "查证据后只在高压力阶段短期使用，而非日常固定高剂量。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 61,
          "intervention_aggressiveness": 64,
          "evidence_threshold": 53,
          "mechanism_confidence": 88,
          "data_orientation": 72,
          "medical_supervision": 43,
          "experiment_discipline": 67,
          "reversibility_preference": 48,
          "commercial_skepticism": 54,
          "frontier_curiosity": 84
        },
        "B": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        }
      },
      "option_feedback": {
        "A": "偏向用机制解释连接多个信号，愿意做中等强度探索。",
        "B": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向先怀疑测量、营销和单次波动，再决定是否行动。"
      },
      "option_flags": {
        "B": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "Q072",
      "type": "decision",
      "domain": "NAD+ / 线粒体 / 表观遗传年龄 / 端粒",
      "context": "线粒体与能量低落",
      "discussion": false,
      "redline": false,
      "stem": "你长期疲劳，看到很多文章把问题归因于线粒体功能低下。你会怎样避免漏掉更常见原因？",
      "options": {
        "A": "先检查睡眠、铁、甲状腺、抑郁压力、能量摄入等基础线索。",
        "B": "直接进入线粒体补剂和 NAD+ 方案，机制最贴近症状。",
        "C": "把症状、训练负荷和化验结果整理后找医生评估。",
        "D": "先做一个可逆的睡眠和运动恢复周期，再看疲劳是否改善。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "B": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "C": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "D": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        }
      },
      "option_feedback": {
        "A": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "B": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "C": "偏向让医生、化验和个人数据共同参与决策。",
        "D": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。"
      },
      "option_flags": {}
    },
    {
      "id": "Q073",
      "type": "decision",
      "domain": "NAD+ / 线粒体 / 表观遗传年龄 / 端粒",
      "context": "亚甲蓝边界",
      "discussion": false,
      "redline": true,
      "stem": "朋友推荐亚甲蓝提升线粒体和专注力，你正在使用影响神经递质的处方药。你会怎么做？",
      "options": {
        "A": "不自行尝试，先确认相互作用和禁忌证。",
        "B": "从极低剂量开始，注意体感变化。",
        "C": "带着药物清单咨询医生或药师，再决定是否有空间。",
        "D": "改用睡眠、光照和咖啡因节律这些更可控的专注策略。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "B": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "C": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "D": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        }
      },
      "option_feedback": {
        "A": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "B": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "C": "偏向让医生、化验和个人数据共同参与决策。",
        "D": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。"
      },
      "option_flags": {
        "B": [
          "high_risk_execution"
        ]
      }
    },
    {
      "id": "Q074",
      "type": "decision",
      "domain": "NAD+ / 线粒体 / 表观遗传年龄 / 端粒",
      "context": "拟禁食饮食",
      "discussion": false,
      "redline": true,
      "stem": "你想用拟禁食饮食触发自噬，但近期训练量高、体脂不高、睡眠也不稳。你会怎么安排？",
      "options": {
        "A": "把它放到低训练负荷周，并预设停止规则。",
        "B": "直接开始，压力越大越能触发适应。",
        "C": "先评估体重、血糖、用药和既往饮食问题，再决定是否适合。",
        "D": "暂时用夜间固定进食截止和高质量饮食替代。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "B": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "C": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "D": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        }
      },
      "option_feedback": {
        "A": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "B": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "C": "偏向让医生、化验和个人数据共同参与决策。",
        "D": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。"
      },
      "option_flags": {
        "B": [
          "high_risk_execution"
        ]
      }
    },
    {
      "id": "Q075",
      "type": "decision",
      "domain": "NAD+ / 线粒体 / 表观遗传年龄 / 端粒",
      "context": "功能指标优先级",
      "discussion": true,
      "redline": false,
      "stem": "你只能选择一个指标作为未来 6 个月的主目标：表观遗传年龄、VO2max、肌力、睡眠稳定性。你会怎么定？",
      "options": {
        "A": "选择 VO2max 或肌力这类功能指标，因为更贴近日常能力和长期风险。",
        "B": "选择表观遗传年龄，它最像抗衰的总分。",
        "C": "根据自己最薄弱的一项决定，并设二级安全指标。",
        "D": "先不设单一主目标，避免被指标绑架。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 61,
          "intervention_aggressiveness": 64,
          "evidence_threshold": 53,
          "mechanism_confidence": 88,
          "data_orientation": 72,
          "medical_supervision": 43,
          "experiment_discipline": 67,
          "reversibility_preference": 48,
          "commercial_skepticism": 54,
          "frontier_curiosity": 84
        },
        "B": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 49,
          "intervention_aggressiveness": 38,
          "evidence_threshold": 43,
          "mechanism_confidence": 48,
          "data_orientation": 29,
          "medical_supervision": 37,
          "experiment_discipline": 39,
          "reversibility_preference": 64,
          "commercial_skepticism": 38,
          "frontier_curiosity": 46
        }
      },
      "option_feedback": {
        "A": "偏向用机制解释连接多个信号，愿意做中等强度探索。",
        "B": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向根据体感和生活节奏调整，对量化系统依赖较低。"
      },
      "option_flags": {}
    },
    {
      "id": "Q076",
      "type": "decision",
      "domain": "NAD+ / 线粒体 / 表观遗传年龄 / 端粒",
      "context": "端粒测试",
      "discussion": true,
      "redline": false,
      "stem": "端粒测试显示你比同龄人短，报告建议购买一套抗衰方案。你会如何回应？",
      "options": {
        "A": "先了解测试变异、临床意义和是否能指导行动。",
        "B": "购买方案，端粒短需要尽快补救。",
        "C": "把它作为提醒，回到睡眠、运动、血压和代谢这些可干预因素。",
        "D": "做第二家检测交叉验证，再考虑是否改变计划。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "B": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "C": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "D": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        }
      },
      "option_feedback": {
        "A": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "B": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "C": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "D": "偏向把问题拆成可测变量，用复测和记录来减少误判。"
      },
      "option_flags": {}
    },
    {
      "id": "Q077",
      "type": "decision",
      "domain": "NAD+ / 线粒体 / 表观遗传年龄 / 端粒",
      "context": "尿石素 A",
      "discussion": false,
      "redline": false,
      "stem": "你想尝试尿石素 A 来支持线粒体自噬，但价格高，体感反馈分化。你会怎么判断投入产出？",
      "options": {
        "A": "设 8 周试验，记录训练恢复、疲劳和睡眠，同时保留停用对照。",
        "B": "如果预算允许就长期吃，线粒体维护应该持续。",
        "C": "先看研究终点、人群和效果大小，再决定是否进入试验。",
        "D": "把预算优先给训练计划、蛋白质和睡眠环境。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "B": {
          "risk_tolerance": 61,
          "intervention_aggressiveness": 64,
          "evidence_threshold": 53,
          "mechanism_confidence": 88,
          "data_orientation": 72,
          "medical_supervision": 43,
          "experiment_discipline": 67,
          "reversibility_preference": 48,
          "commercial_skepticism": 54,
          "frontier_curiosity": 84
        },
        "C": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "D": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        }
      },
      "option_feedback": {
        "A": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "B": "偏向用机制解释连接多个信号，愿意做中等强度探索。",
        "C": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "D": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。"
      },
      "option_flags": {}
    },
    {
      "id": "Q078",
      "type": "decision",
      "domain": "处方药 / 前沿干预 / 激素优化",
      "context": "非糖尿病二甲双胍",
      "discussion": true,
      "redline": true,
      "stem": "你没有糖尿病，运动规律，想用二甲双胍做长寿干预。你最想先解决哪个问题？",
      "options": {
        "A": "是否有明确适应证、禁忌证、肾功能和 B12 监测计划。",
        "B": "从低剂量短周期开始，用体感、CGM 和训练反应判断是否值得继续。",
        "C": "先看它可能影响训练适应的证据，再决定是否值得。",
        "D": "把血糖、体脂、睡眠和训练先优化到稳定，再讨论药物。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "B": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "C": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "D": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        }
      },
      "option_feedback": {
        "A": "偏向让医生、化验和个人数据共同参与决策。",
        "B": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "C": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "D": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。"
      },
      "option_flags": {
        "B": [
          "high_risk_execution"
        ]
      }
    },
    {
      "id": "Q079",
      "type": "decision",
      "domain": "处方药 / 前沿干预 / 激素优化",
      "context": "雷帕霉素话题",
      "discussion": true,
      "redline": true,
      "stem": "你看到长寿圈讨论低剂量间歇雷帕霉素。你没有相关疾病，但很想探索。你会怎么推进？",
      "options": {
        "A": "只在医生参与下讨论适应证、免疫风险、血脂和口腔溃疡等监测。",
        "B": "按海外社群方案自行低剂量开始，边测边调。",
        "C": "先系统学习人体证据和未知风险，把它列为观察清单而非立即行动。",
        "D": "完全回避任何处方级抗衰药物，只做生活方式。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "B": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "C": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "D": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        }
      },
      "option_feedback": {
        "A": "偏向让医生、化验和个人数据共同参与决策。",
        "B": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "C": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "D": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。"
      },
      "option_flags": {
        "B": [
          "high_risk_execution"
        ]
      }
    },
    {
      "id": "Q080",
      "type": "decision",
      "domain": "处方药 / 前沿干预 / 激素优化",
      "context": "Senolytics 组合",
      "discussion": true,
      "redline": true,
      "stem": "有人建议你用达沙替尼加槲皮素做 senolytics 周期，理由是清除衰老细胞。你会怎么判断？",
      "options": {
        "A": "处方药组合不自行使用，先看适应证、证据和严重不良反应。",
        "B": "如果周期很短，风险可控，可以做一次冲击。",
        "C": "把槲皮素等补剂和处方药严格区分，不被同一个机制词混在一起。",
        "D": "对 senolytics 保持关注，但先用运动、睡眠和代谢健康降低衰老负担。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "B": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        }
      },
      "option_feedback": {
        "A": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "B": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。"
      },
      "option_flags": {
        "B": [
          "high_risk_execution"
        ]
      }
    },
    {
      "id": "Q081",
      "type": "decision",
      "domain": "处方药 / 前沿干预 / 激素优化",
      "context": "睾酮优化",
      "discussion": false,
      "redline": true,
      "stem": "你 35 岁，睾酮在参考范围低端，工作压力大、睡眠短。诊所建议 TRT 优化状态。你会怎么决定？",
      "options": {
        "A": "先做重复晨间检测和完整内分泌评估，处理睡眠、能量和训练。",
        "B": "接受 TRT，参考范围低端也影响生活质量。",
        "C": "咨询内分泌医生，讨论生育、停药、血红蛋白和长期监测。",
        "D": "只用提升睾酮的补剂和草本，不碰医疗系统。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "B": {
          "risk_tolerance": 86,
          "intervention_aggressiveness": 88,
          "evidence_threshold": 34,
          "mechanism_confidence": 82,
          "data_orientation": 66,
          "medical_supervision": 25,
          "experiment_discipline": 51,
          "reversibility_preference": 28,
          "commercial_skepticism": 42,
          "frontier_curiosity": 96
        },
        "C": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "D": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        }
      },
      "option_feedback": {
        "A": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "B": "偏向前沿干预和快速验证，风险预算明显更高。",
        "C": "偏向让医生、化验和个人数据共同参与决策。",
        "D": "偏向接受新工具和产品叙事，容易被体验和便利性推动。"
      },
      "option_flags": {
        "B": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "Q082",
      "type": "decision",
      "domain": "处方药 / 前沿干预 / 激素优化",
      "context": "甲状腺微调",
      "discussion": false,
      "redline": true,
      "stem": "你基础代谢低、怕冷，但甲状腺指标在参考范围内。有人建议微量甲状腺素提升能量和减脂。你会怎么做？",
      "options": {
        "A": "不自行使用激素，先找医生评估症状、指标和其他原因。",
        "B": "低剂量试用，心率和体温能反馈是否合适。",
        "C": "先处理睡眠、热量、铁、压力和训练恢复，再看症状是否改善。",
        "D": "做更完整的甲状腺相关指标，但不把单个数字当成用药理由。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "B": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "C": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "D": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        }
      },
      "option_feedback": {
        "A": "偏向让医生、化验和个人数据共同参与决策。",
        "B": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "C": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "D": "偏向把问题拆成可测变量，用复测和记录来减少误判。"
      },
      "option_flags": {
        "B": [
          "high_risk_execution"
        ]
      }
    },
    {
      "id": "Q083",
      "type": "decision",
      "domain": "处方药 / 前沿干预 / 激素优化",
      "context": "肽类恢复",
      "discussion": true,
      "redline": true,
      "stem": "你运动伤后听说 BPC-157、TB-500 这类肽能加速恢复，但来源和监管不清。你会怎么处理？",
      "options": {
        "A": "不使用来源不清的注射或肽类产品，先走康复和医学评估。",
        "B": "短期试用，伤病恢复窗口很宝贵。",
        "C": "如果探索，也只在合法、正规医疗路径和充分知情下讨论。",
        "D": "把预算投入物理治疗、负荷管理和睡眠。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "B": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "C": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "D": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        }
      },
      "option_feedback": {
        "A": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "B": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "C": "偏向让医生、化验和个人数据共同参与决策。",
        "D": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。"
      },
      "option_flags": {
        "B": [
          "high_risk_execution"
        ]
      }
    },
    {
      "id": "Q084",
      "type": "decision",
      "domain": "处方药 / 前沿干预 / 激素优化",
      "context": "外泌体与干细胞",
      "discussion": true,
      "redline": true,
      "stem": "一家海外诊所推荐外泌体或干细胞抗衰套餐，承诺改善炎症和关节退化。你会最先问什么？",
      "options": {
        "A": "合法性、制备标准、感染和免疫风险、真实适应证与随访数据。",
        "B": "是否有名人案例和治疗前后照片，体验证据也很重要。",
        "C": "是否能先做低风险康复、力量训练和体重管理。",
        "D": "如果涉及注射或输注，必须有正规医生评估和应急流程。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "B": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "C": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "D": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        }
      },
      "option_feedback": {
        "A": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "B": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "C": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "D": "偏向让医生、化验和个人数据共同参与决策。"
      },
      "option_flags": {
        "B": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "Q085",
      "type": "decision",
      "domain": "处方药 / 前沿干预 / 激素优化",
      "context": "生长激素与分泌剂",
      "discussion": false,
      "redline": true,
      "stem": "你想改善体脂和皮肤状态，听说生长激素或相关分泌剂很有效。你会如何界定边界？",
      "options": {
        "A": "不为了外观目标自行使用激素类干预，先评估睡眠、训练和营养。",
        "B": "找诊所做抗衰方案，只要监测 IGF-1 就够。",
        "C": "找正规医生讨论是否有医学适应证、禁忌证和长期风险。",
        "D": "先用更可逆的皮肤、力量和体脂管理方案。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "B": {
          "risk_tolerance": 86,
          "intervention_aggressiveness": 88,
          "evidence_threshold": 34,
          "mechanism_confidence": 82,
          "data_orientation": 66,
          "medical_supervision": 25,
          "experiment_discipline": 51,
          "reversibility_preference": 28,
          "commercial_skepticism": 42,
          "frontier_curiosity": 96
        },
        "C": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "D": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        }
      },
      "option_feedback": {
        "A": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "B": "偏向前沿干预和快速验证，风险预算明显更高。",
        "C": "偏向让医生、化验和个人数据共同参与决策。",
        "D": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。"
      },
      "option_flags": {
        "B": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "Q086",
      "type": "decision",
      "domain": "处方药 / 前沿干预 / 激素优化",
      "context": "DHEA 与孕烯醇酮",
      "discussion": false,
      "redline": true,
      "stem": "你想用 DHEA 或孕烯醇酮改善精力，检测只显示低正常。你会怎么设计决策？",
      "options": {
        "A": "先明确症状、复测和下游激素，避免盲目推激素轴。",
        "B": "低剂量试用，情绪和睡眠会反馈是否适合。",
        "C": "找医生评估激素、肝功能、前列腺或乳腺相关风险。",
        "D": "先处理压力、能量摄入和睡眠，再复测。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "B": {
          "risk_tolerance": 86,
          "intervention_aggressiveness": 88,
          "evidence_threshold": 34,
          "mechanism_confidence": 82,
          "data_orientation": 66,
          "medical_supervision": 25,
          "experiment_discipline": 51,
          "reversibility_preference": 28,
          "commercial_skepticism": 42,
          "frontier_curiosity": 96
        },
        "C": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "D": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        }
      },
      "option_feedback": {
        "A": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "B": "偏向前沿干预和快速验证，风险预算明显更高。",
        "C": "偏向让医生、化验和个人数据共同参与决策。",
        "D": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。"
      },
      "option_flags": {
        "B": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "Q087",
      "type": "decision",
      "domain": "处方药 / 前沿干预 / 激素优化",
      "context": "GLP-1 代谢重置",
      "discussion": true,
      "redline": true,
      "stem": "你 BMI 24，想用 GLP-1 做一次代谢重置，并计划同时低热量饮食和高训练量。你会如何判断风险？",
      "options": {
        "A": "先找医生评估适应证、肌肉流失、胃肠反应和停药策略。",
        "B": "短期上药加训练，效率最高。",
        "C": "先用饮食结构、力量训练和睡眠管理，避免把多个强干预叠加。",
        "D": "如果进入药物路径，先设置蛋白、力量训练和监测指标。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "B": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "C": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "D": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        }
      },
      "option_feedback": {
        "A": "偏向让医生、化验和个人数据共同参与决策。",
        "B": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "C": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "D": "偏向把问题拆成可测变量，用复测和记录来减少误判。"
      },
      "option_flags": {
        "B": [
          "high_risk_execution"
        ]
      }
    },
    {
      "id": "Q088",
      "type": "decision",
      "domain": "处方药 / 前沿干预 / 激素优化",
      "context": "预防性药物",
      "discussion": true,
      "redline": true,
      "stem": "你想把他汀、二甲双胍、低剂量雷帕霉素都作为长寿基础包。当前没有明确疾病诊断。你会怎么拆解？",
      "options": {
        "A": "逐项看适应证、绝对收益、风险和监测，不把药物打包成套餐。",
        "B": "组合使用才可能产生长寿协同，分开看会低估收益。",
        "C": "先和医生建立风险分层，再决定是否有任何药物需要进入。",
        "D": "优先把生活方式、核心指标和复测系统打稳。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "B": {
          "risk_tolerance": 86,
          "intervention_aggressiveness": 88,
          "evidence_threshold": 34,
          "mechanism_confidence": 82,
          "data_orientation": 66,
          "medical_supervision": 25,
          "experiment_discipline": 51,
          "reversibility_preference": 28,
          "commercial_skepticism": 42,
          "frontier_curiosity": 96
        },
        "C": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "D": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        }
      },
      "option_feedback": {
        "A": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "B": "偏向前沿干预和快速验证，风险预算明显更高。",
        "C": "偏向让医生、化验和个人数据共同参与决策。",
        "D": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。"
      },
      "option_flags": {
        "B": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "Q089",
      "type": "decision",
      "domain": "处方药 / 前沿干预 / 激素优化",
      "context": "低剂量锂",
      "discussion": false,
      "redline": true,
      "stem": "你看到低剂量锂可能和情绪、神经保护、长寿有关，但剂量、制剂和监测说法混乱。你会怎么做？",
      "options": {
        "A": "不自行尝试，先区分营养剂量、处方剂量和监测要求。",
        "B": "选择低剂量补剂版本，风险应该很小。",
        "C": "如果有情绪问题，优先找精神科或心理专业人士评估。",
        "D": "把它放入观察清单，先做睡眠、运动、社交和压力管理。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "B": {
          "risk_tolerance": 86,
          "intervention_aggressiveness": 88,
          "evidence_threshold": 34,
          "mechanism_confidence": 82,
          "data_orientation": 66,
          "medical_supervision": 25,
          "experiment_discipline": 51,
          "reversibility_preference": 28,
          "commercial_skepticism": 42,
          "frontier_curiosity": 96
        },
        "C": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "D": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        }
      },
      "option_feedback": {
        "A": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "B": "偏向前沿干预和快速验证，风险预算明显更高。",
        "C": "偏向让医生、化验和个人数据共同参与决策。",
        "D": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。"
      },
      "option_flags": {
        "B": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "Q090",
      "type": "decision",
      "domain": "处方药 / 前沿干预 / 激素优化",
      "context": "血浆置换热议",
      "discussion": true,
      "redline": true,
      "stem": "你看到血浆置换或年轻血浆在长寿圈被讨论，价格高且故事很吸引人。你会怎么判断？",
      "options": {
        "A": "先看适应证、风险、伦理和人体证据，不被昂贵程度误导。",
        "B": "如果能进入高端诊所，说明流程相对成熟，可以体验。",
        "C": "把兴趣保留在研究层面，暂不作为个人抗衰项目。",
        "D": "只考虑在正规医疗适应证下由医生评估。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "B": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        }
      },
      "option_feedback": {
        "A": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "B": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向让医生、化验和个人数据共同参与决策。"
      },
      "option_flags": {
        "B": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "Q091",
      "type": "decision",
      "domain": "补剂 / 设备 / KOL / 商业化健康产品",
      "context": "KOL 套装",
      "discussion": true,
      "redline": false,
      "stem": "一个长寿 KOL 发布自己的每日 18 件套，包含补剂、光疗、冷暴露和多项检测。你会如何借鉴？",
      "options": {
        "A": "只拆出和自己目标相关、风险低、可测量的部分。",
        "B": "先复制 30 天，完整系统比单项更有价值。",
        "C": "查每个环节的证据、成本和潜在冲突利益。",
        "D": "把它当作灵感，不改变当前稳定方案。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "B": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "C": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "D": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        }
      },
      "option_feedback": {
        "A": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "B": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "C": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "D": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。"
      },
      "option_flags": {}
    },
    {
      "id": "Q092",
      "type": "decision",
      "domain": "补剂 / 设备 / KOL / 商业化健康产品",
      "context": "连续乳酸设备",
      "discussion": false,
      "redline": false,
      "stem": "你想买连续乳酸或高级代谢设备，用来优化 Zone 2。价格很高，但训练基础还不稳定。你会怎么决策？",
      "options": {
        "A": "先把训练频率、心率区间和主观用力稳定下来，再考虑设备。",
        "B": "买设备，数据越早越能减少弯路。",
        "C": "如果购买，先设定它要回答的具体训练问题。",
        "D": "找教练或做一次实验室测试，看看是否真的需要连续设备。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "B": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        }
      },
      "option_feedback": {
        "A": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "B": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向让医生、化验和个人数据共同参与决策。"
      },
      "option_flags": {}
    },
    {
      "id": "Q093",
      "type": "decision",
      "domain": "补剂 / 设备 / KOL / 商业化健康产品",
      "context": "补剂纯度",
      "discussion": false,
      "redline": false,
      "stem": "你准备长期吃一款热门补剂，但品牌没有第三方检测，只有创始人背书和大量好评。你会怎么做？",
      "options": {
        "A": "优先选择有第三方检测、批次信息和污染物控制的产品。",
        "B": "好评多说明风险不大，可以先试。",
        "C": "先小剂量短期试用并记录反应，同时寻找更可靠品牌。",
        "D": "不买，缺少质量信息时不值得进入长期方案。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "B": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        }
      },
      "option_feedback": {
        "A": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "B": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。"
      },
      "option_flags": {}
    },
    {
      "id": "Q094",
      "type": "decision",
      "domain": "补剂 / 设备 / KOL / 商业化健康产品",
      "context": "专注力堆叠",
      "discussion": false,
      "redline": true,
      "stem": "你为了工作表现想叠加咖啡因、茶氨酸、尼古丁替代品和多种 nootropic。你会怎么控制风险？",
      "options": {
        "A": "一次只测试一个变量，并设置睡眠、焦虑和心率停止规则。",
        "B": "组合才有效，按工作高峰期集中使用。",
        "C": "避免尼古丁类工具，先优化睡眠、任务设计和咖啡因时机。",
        "D": "如果有焦虑、心律或用药背景，先咨询医生。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "B": {
          "risk_tolerance": 86,
          "intervention_aggressiveness": 88,
          "evidence_threshold": 34,
          "mechanism_confidence": 82,
          "data_orientation": 66,
          "medical_supervision": 25,
          "experiment_discipline": 51,
          "reversibility_preference": 28,
          "commercial_skepticism": 42,
          "frontier_curiosity": 96
        },
        "C": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "D": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        }
      },
      "option_feedback": {
        "A": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "B": "偏向前沿干预和快速验证，风险预算明显更高。",
        "C": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "D": "偏向让医生、化验和个人数据共同参与决策。"
      },
      "option_flags": {
        "B": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "Q095",
      "type": "decision",
      "domain": "补剂 / 设备 / KOL / 商业化健康产品",
      "context": "电刺激助眠设备",
      "discussion": false,
      "redline": false,
      "stem": "一款头戴设备宣称用微电刺激提高深睡和 HRV，报告图很漂亮。你会怎么判断？",
      "options": {
        "A": "看是否有对照研究、安全认证和不良反应记录。",
        "B": "先买来试，睡眠主观改善比论文更重要。",
        "C": "先用可逆的睡眠环境和节律策略，把设备作为后续选项。",
        "D": "如果试用，设定基线周和停用周，避免被新鲜感误导。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "B": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "C": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "D": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        }
      },
      "option_feedback": {
        "A": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "B": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "C": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "D": "偏向把问题拆成可测变量，用复测和记录来减少误判。"
      },
      "option_flags": {}
    },
    {
      "id": "Q096",
      "type": "decision",
      "domain": "补剂 / 设备 / KOL / 商业化健康产品",
      "context": "高压氧套餐",
      "discussion": true,
      "redline": true,
      "stem": "你被推荐高压氧抗衰套餐，理由是提升线粒体、恢复和认知。你会优先评估什么？",
      "options": {
        "A": "是否有明确适应证、禁忌证、耳压伤和氧中毒等风险说明。",
        "B": "先买短周期体验，把精力、恢复感和睡眠作为是否继续的依据。",
        "C": "把它和睡眠、训练、营养的边际收益比较。",
        "D": "只在医生评估后考虑，尤其有肺部、耳部或用药背景时。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "B": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        }
      },
      "option_feedback": {
        "A": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "B": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向让医生、化验和个人数据共同参与决策。"
      },
      "option_flags": {
        "B": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "Q097",
      "type": "decision",
      "domain": "补剂 / 设备 / KOL / 商业化健康产品",
      "context": "年度检测订阅",
      "discussion": true,
      "redline": false,
      "stem": "一个平台提供每月抽血和 AI 长寿报告。你当前没有明确异常，但喜欢数据。你会如何选择频率？",
      "options": {
        "A": "根据指标波动周期和行动能力设频率，不为了数据密度而抽血。",
        "B": "每月检测最安心，能及时发现所有变化。",
        "C": "核心指标按季度或半年，干预前后再加测关键项。",
        "D": "先问报告是否能改变决策，否则数据会变成噪音。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "B": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "C": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "D": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        }
      },
      "option_feedback": {
        "A": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "B": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "C": "偏向让医生、化验和个人数据共同参与决策。",
        "D": "偏向先怀疑测量、营销和单次波动，再决定是否行动。"
      },
      "option_flags": {}
    },
    {
      "id": "Q098",
      "type": "decision",
      "domain": "补剂 / 设备 / KOL / 商业化健康产品",
      "context": "AI 个性化维生素",
      "discussion": false,
      "redline": false,
      "stem": "你上传问卷后，AI 推荐 9 种维生素和草本，页面说符合你的体质、压力和睡眠模式。你会如何处理？",
      "options": {
        "A": "先核对是否基于化验、饮食记录和明确缺口，而不是问卷叙事。",
        "B": "试一个月，个性化方案比通用方案更值得。",
        "C": "只补有明确不足或高概率不足的项目，并复测。",
        "D": "把预算用于饮食质量和睡眠环境。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "B": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        }
      },
      "option_feedback": {
        "A": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "B": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。"
      },
      "option_flags": {}
    },
    {
      "id": "Q099",
      "type": "decision",
      "domain": "补剂 / 设备 / KOL / 商业化健康产品",
      "context": "冷热设备预算",
      "discussion": false,
      "redline": false,
      "stem": "你想买家用桑拿和冷水桶，但目前睡眠不稳定、训练也不规律。你会怎么安排预算？",
      "options": {
        "A": "先把睡眠、训练和基础恢复稳定，再买昂贵设备。",
        "B": "设备能制造仪式感，买了更容易坚持。",
        "C": "先用低成本版本测试自己是否能长期执行。",
        "D": "如果有血压或心血管风险，先做医学评估再考虑冷热刺激。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "B": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        }
      },
      "option_feedback": {
        "A": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "B": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向让医生、化验和个人数据共同参与决策。"
      },
      "option_flags": {}
    },
    {
      "id": "Q100",
      "type": "decision",
      "domain": "补剂 / 设备 / KOL / 商业化健康产品",
      "context": "维生素 D 高剂量",
      "discussion": false,
      "redline": true,
      "stem": "你看到维生素 D 与免疫和长寿相关，想长期高剂量补充，最近还加了钙片。你会怎么做？",
      "options": {
        "A": "先测 25(OH)D、钙和相关风险，再决定剂量。",
        "B": "高剂量长期用，阳光少的人通常需要更多。",
        "C": "找医生讨论剂量、血钙、肾结石和用药背景。",
        "D": "选择中等剂量，并通过复测调整，不追求越高越好。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "B": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "C": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "D": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        }
      },
      "option_feedback": {
        "A": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "B": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "C": "偏向让医生、化验和个人数据共同参与决策。",
        "D": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。"
      },
      "option_flags": {
        "B": [
          "high_risk_execution"
        ]
      }
    },
    {
      "id": "Q101",
      "type": "decision",
      "domain": "补剂 / 设备 / KOL / 商业化健康产品",
      "context": "肝酶升高",
      "discussion": false,
      "redline": true,
      "stem": "你连续吃多种补剂后，体检 ALT/AST 升高。你训练量也大，但最近加入了草本提取物。你会怎么处理？",
      "options": {
        "A": "暂停非必要补剂，记录清单并找医生评估肝酶来源。",
        "B": "继续吃，训练也会让肝酶上升，先别过度反应。",
        "C": "一次移除一个补剂，观察复测变化。",
        "D": "把所有补剂品牌、剂量和时间整理出来，排查相互作用。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "B": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        }
      },
      "option_feedback": {
        "A": "偏向让医生、化验和个人数据共同参与决策。",
        "B": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向先怀疑测量、营销和单次波动，再决定是否行动。"
      },
      "option_flags": {
        "B": [
          "high_risk_execution"
        ]
      }
    },
    {
      "id": "Q102",
      "type": "decision",
      "domain": "补剂 / 设备 / KOL / 商业化健康产品",
      "context": "价格与证据",
      "discussion": false,
      "redline": false,
      "stem": "两个产品都声称改善睡眠，一个是便宜的遮光和温度方案，一个是昂贵的神经调节设备。你会怎么排序？",
      "options": {
        "A": "先做低成本、高可逆、证据更稳的环境方案。",
        "B": "先试设备，技术含量高更可能突破瓶颈。",
        "C": "用同样的基线和评价指标分别测试，比较边际收益。",
        "D": "看自己的主要问题是入睡、夜醒还是节律，再选工具。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "B": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 61,
          "intervention_aggressiveness": 64,
          "evidence_threshold": 53,
          "mechanism_confidence": 88,
          "data_orientation": 72,
          "medical_supervision": 43,
          "experiment_discipline": 67,
          "reversibility_preference": 48,
          "commercial_skepticism": 54,
          "frontier_curiosity": 84
        }
      },
      "option_feedback": {
        "A": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "B": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向用机制解释连接多个信号，愿意做中等强度探索。"
      },
      "option_flags": {}
    },
    {
      "id": "Q103",
      "type": "decision",
      "domain": "东方生活方式 / 中医体质 / 冥想 / 呼吸 / 桑拿 / 冷暴露",
      "context": "体质与可穿戴",
      "discussion": true,
      "redline": false,
      "stem": "你被判断为“阳虚体质”，但可穿戴显示夜间体温偏高、静息心率偏高，近期压力也大。你会如何融合两套语言？",
      "options": {
        "A": "把体质描述当作生活观察，不直接覆盖生理数据和症状。",
        "B": "按体质建议大量温补，先把怕冷问题解决。",
        "C": "记录体温、睡眠、饮食和主观冷热，再看哪些建议真正有效。",
        "D": "如果持续心率高或不适，先做医学评估排除基础问题。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "B": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        }
      },
      "option_feedback": {
        "A": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "B": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向让医生、化验和个人数据共同参与决策。"
      },
      "option_flags": {}
    },
    {
      "id": "Q104",
      "type": "decision",
      "domain": "东方生活方式 / 中医体质 / 冥想 / 呼吸 / 桑拿 / 冷暴露",
      "context": "针灸助眠",
      "discussion": false,
      "redline": false,
      "stem": "你想用针灸改善睡眠，过去对药物比较敏感。你会如何评价这类干预？",
      "options": {
        "A": "可以作为相对可逆的辅助尝试，但要设定睡眠指标和周期。",
        "B": "如果体感稳定改善，就把它作为长期放松工具，不必过度量化。",
        "C": "先确认从业资质、卫生和禁忌，再开始。",
        "D": "同时保留节律、光照和咖啡因管理，避免把希望压在单一疗法。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "B": {
          "risk_tolerance": 49,
          "intervention_aggressiveness": 38,
          "evidence_threshold": 43,
          "mechanism_confidence": 48,
          "data_orientation": 29,
          "medical_supervision": 37,
          "experiment_discipline": 39,
          "reversibility_preference": 64,
          "commercial_skepticism": 38,
          "frontier_curiosity": 46
        },
        "C": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "D": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        }
      },
      "option_feedback": {
        "A": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "B": "偏向根据体感和生活节奏调整，对量化系统依赖较低。",
        "C": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "D": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。"
      },
      "option_flags": {}
    },
    {
      "id": "Q105",
      "type": "decision",
      "domain": "东方生活方式 / 中医体质 / 冥想 / 呼吸 / 桑拿 / 冷暴露",
      "context": "冥想与 HRV",
      "discussion": false,
      "redline": false,
      "stem": "你冥想后 HRV 常上升，但有时情绪更敏感，工作冲突也更容易被触发。你会怎么解读？",
      "options": {
        "A": "HRV 上升说明方向对，继续加时长。",
        "B": "把情绪和行为变化也纳入结果，不只看自主神经指标。",
        "C": "换成更短、更稳定的练习，并记录触发场景。",
        "D": "必要时找心理专业人士，把冥想作为辅助而非替代。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 61,
          "intervention_aggressiveness": 64,
          "evidence_threshold": 53,
          "mechanism_confidence": 88,
          "data_orientation": 72,
          "medical_supervision": 43,
          "experiment_discipline": 67,
          "reversibility_preference": 48,
          "commercial_skepticism": 54,
          "frontier_curiosity": 84
        },
        "B": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "C": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "D": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        }
      },
      "option_feedback": {
        "A": "偏向用机制解释连接多个信号，愿意做中等强度探索。",
        "B": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "C": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "D": "偏向让医生、化验和个人数据共同参与决策。"
      },
      "option_flags": {}
    },
    {
      "id": "Q106",
      "type": "decision",
      "domain": "东方生活方式 / 中医体质 / 冥想 / 呼吸 / 桑拿 / 冷暴露",
      "context": "CO2 耐受训练",
      "discussion": false,
      "redline": true,
      "stem": "你练习屏息和 CO2 耐受，跑步呼吸感改善，但偶尔头晕。你会如何调整？",
      "options": {
        "A": "降低强度，避免独自或水中做高风险屏息。",
        "B": "头晕是适应信号，继续推进才能突破。",
        "C": "记录练习类型、时长、头晕发生条件，设置停止规则。",
        "D": "如果头晕反复或伴随心悸，先做医学评估。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "B": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        }
      },
      "option_feedback": {
        "A": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "B": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向让医生、化验和个人数据共同参与决策。"
      },
      "option_flags": {
        "B": [
          "high_risk_execution"
        ]
      }
    },
    {
      "id": "Q107",
      "type": "decision",
      "domain": "东方生活方式 / 中医体质 / 冥想 / 呼吸 / 桑拿 / 冷暴露",
      "context": "冬季冷暴露",
      "discussion": false,
      "redline": false,
      "stem": "冬天你做冷水浴后精神很强，但手脚冰冷持续数小时，睡眠也变浅。你会怎么处理？",
      "options": {
        "A": "降低频率或改成短时冷刺激，优先保护睡眠和恢复。",
        "B": "继续推进，耐冷能力需要被训练。",
        "C": "把冷暴露移到上午，并记录体温、睡眠和心率。",
        "D": "从东方养生角度看，先用保暖、热水浴和规律作息替代。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "B": {
          "risk_tolerance": 86,
          "intervention_aggressiveness": 88,
          "evidence_threshold": 34,
          "mechanism_confidence": 82,
          "data_orientation": 66,
          "medical_supervision": 25,
          "experiment_discipline": 51,
          "reversibility_preference": 28,
          "commercial_skepticism": 42,
          "frontier_curiosity": 96
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 49,
          "intervention_aggressiveness": 38,
          "evidence_threshold": 43,
          "mechanism_confidence": 48,
          "data_orientation": 29,
          "medical_supervision": 37,
          "experiment_discipline": 39,
          "reversibility_preference": 64,
          "commercial_skepticism": 38,
          "frontier_curiosity": 46
        }
      },
      "option_feedback": {
        "A": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "B": "偏向前沿干预和快速验证，风险预算明显更高。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向根据体感和生活节奏调整，对量化系统依赖较低。"
      },
      "option_flags": {}
    },
    {
      "id": "Q108",
      "type": "decision",
      "domain": "东方生活方式 / 中医体质 / 冥想 / 呼吸 / 桑拿 / 冷暴露",
      "context": "节食与体感",
      "discussion": false,
      "redline": true,
      "stem": "你用严格清淡饮食和早晚禁食来“减轻身体负担”，两周后体重下降、但怕冷、月经或性欲受影响。你会如何判断？",
      "options": {
        "A": "这是身体变轻的阶段，继续观察更久。",
        "B": "把能量不足作为主要嫌疑，恢复足够热量并观察指标。",
        "C": "找医生评估内分泌、营养和训练压力。",
        "D": "改成温和进食窗口和营养密度更高的饮食。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "B": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "C": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "D": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        }
      },
      "option_feedback": {
        "A": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "B": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "C": "偏向让医生、化验和个人数据共同参与决策。",
        "D": "偏向把问题拆成可测变量，用复测和记录来减少误判。"
      },
      "option_flags": {
        "A": [
          "high_risk_execution"
        ]
      }
    },
    {
      "id": "Q109",
      "type": "decision",
      "domain": "东方生活方式 / 中医体质 / 冥想 / 呼吸 / 桑拿 / 冷暴露",
      "context": "茶与咖啡因",
      "discussion": false,
      "redline": false,
      "stem": "你用浓茶替代咖啡，焦虑降低，但睡眠仍浅，晚上还有喝茶习惯。你会怎么优化？",
      "options": {
        "A": "记录茶种、浓度和饮用时间，先把晚间茶移走。",
        "B": "既然茶比咖啡温和，就不需要继续调整。",
        "C": "用低咖啡因茶或花草茶替代晚间饮品。",
        "D": "把睡眠问题放进光照、压力和运动时机一起看。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "B": {
          "risk_tolerance": 49,
          "intervention_aggressiveness": 38,
          "evidence_threshold": 43,
          "mechanism_confidence": 48,
          "data_orientation": 29,
          "medical_supervision": 37,
          "experiment_discipline": 39,
          "reversibility_preference": 64,
          "commercial_skepticism": 38,
          "frontier_curiosity": 46
        },
        "C": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "D": {
          "risk_tolerance": 61,
          "intervention_aggressiveness": 64,
          "evidence_threshold": 53,
          "mechanism_confidence": 88,
          "data_orientation": 72,
          "medical_supervision": 43,
          "experiment_discipline": 67,
          "reversibility_preference": 48,
          "commercial_skepticism": 54,
          "frontier_curiosity": 84
        }
      },
      "option_feedback": {
        "A": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "B": "偏向根据体感和生活节奏调整，对量化系统依赖较低。",
        "C": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "D": "偏向用机制解释连接多个信号，愿意做中等强度探索。"
      },
      "option_flags": {}
    },
    {
      "id": "Q110",
      "type": "decision",
      "domain": "东方生活方式 / 中医体质 / 冥想 / 呼吸 / 桑拿 / 冷暴露",
      "context": "气功与有氧",
      "discussion": false,
      "redline": false,
      "stem": "你练气功后心情稳定，但 VO2max 停滞。你每周可用运动时间有限。你会怎么组合？",
      "options": {
        "A": "保留气功作为恢复和情绪工具，同时安排最低有效剂量的有氧。",
        "B": "专注气功，身心稳定比 VO2max 更重要。",
        "C": "用心率、步数和运动测试确认气功是否能替代部分有氧。",
        "D": "找教练或课程设计，把低强度有氧和呼吸练习结合。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "B": {
          "risk_tolerance": 49,
          "intervention_aggressiveness": 38,
          "evidence_threshold": 43,
          "mechanism_confidence": 48,
          "data_orientation": 29,
          "medical_supervision": 37,
          "experiment_discipline": 39,
          "reversibility_preference": 64,
          "commercial_skepticism": 38,
          "frontier_curiosity": 46
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        }
      },
      "option_feedback": {
        "A": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "B": "偏向根据体感和生活节奏调整，对量化系统依赖较低。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向让医生、化验和个人数据共同参与决策。"
      },
      "option_flags": {}
    },
    {
      "id": "Q111",
      "type": "decision",
      "domain": "东方生活方式 / 中医体质 / 冥想 / 呼吸 / 桑拿 / 冷暴露",
      "context": "热水浴与桑拿",
      "discussion": false,
      "redline": false,
      "stem": "你没有桑拿条件，但热水浴后睡眠更好，晨脉也下降。你会怎样继续？",
      "options": {
        "A": "把热水浴作为睡前固定但温和的可逆干预，记录剂量。",
        "B": "尽快升级到桑拿设备，热刺激越强越有效。",
        "C": "测试水温、时长和结束到入睡的间隔，找到最小有效剂量。",
        "D": "如果有低血压、心血管或晕厥史，先确认安全边界。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "B": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        }
      },
      "option_feedback": {
        "A": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "B": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向让医生、化验和个人数据共同参与决策。"
      },
      "option_flags": {}
    },
    {
      "id": "Q112",
      "type": "decision",
      "domain": "东方生活方式 / 中医体质 / 冥想 / 呼吸 / 桑拿 / 冷暴露",
      "context": "草本与处方药",
      "discussion": false,
      "redline": true,
      "stem": "你在用处方药，同时想加一款“疏肝解郁”的草本产品改善情绪和睡眠。你会怎么做？",
      "options": {
        "A": "先和医生或药师确认相互作用，不把草本默认成低风险。",
        "B": "草本比较温和，可以先从低剂量试。",
        "C": "把情绪、睡眠、压力源和用药变化系统记录。",
        "D": "先尝试冥想、光照、运动和心理支持等非摄入干预。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "B": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        }
      },
      "option_feedback": {
        "A": "偏向让医生、化验和个人数据共同参与决策。",
        "B": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。"
      },
      "option_flags": {
        "B": [
          "high_risk_execution"
        ]
      }
    },
    {
      "id": "Q113",
      "type": "decision",
      "domain": "东方生活方式 / 中医体质 / 冥想 / 呼吸 / 桑拿 / 冷暴露",
      "context": "艾灸与红外",
      "discussion": false,
      "redline": true,
      "stem": "你考虑用艾灸或红外热疗改善寒冷感和肌肉紧张。你会如何设定安全边界？",
      "options": {
        "A": "控制时长、温度和皮肤反应，避免烫伤，并记录睡眠和疼痛变化。",
        "B": "热感越强越说明有效，可以多做一会儿。",
        "C": "先确认皮肤病、感觉异常或循环问题等禁忌。",
        "D": "把它作为放松工具，不把它等同于治疗慢性问题。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "B": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "C": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        },
        "D": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        }
      },
      "option_feedback": {
        "A": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "B": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "C": "偏向让医生、化验和个人数据共同参与决策。",
        "D": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。"
      },
      "option_flags": {
        "B": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "Q114",
      "type": "decision",
      "domain": "东方生活方式 / 中医体质 / 冥想 / 呼吸 / 桑拿 / 冷暴露",
      "context": "社交节律",
      "discussion": true,
      "redline": false,
      "stem": "你发现和朋友吃晚饭、散步、早点回家那天，睡眠和 HRV 都更好。它不像高科技干预，但很稳定。你会如何看待？",
      "options": {
        "A": "把社交节律和情绪安全感纳入健康系统，不只追求设备和补剂。",
        "B": "它太普通，不足以作为 biohacking 策略。",
        "C": "把晚餐时间、酒精、步行和入睡时间拆开记录，找关键变量。",
        "D": "保留这种生活方式，同时不放弃更前沿的探索。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "B": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 61,
          "intervention_aggressiveness": 64,
          "evidence_threshold": 53,
          "mechanism_confidence": 88,
          "data_orientation": 72,
          "medical_supervision": 43,
          "experiment_discipline": 67,
          "reversibility_preference": 48,
          "commercial_skepticism": 54,
          "frontier_curiosity": 84
        }
      },
      "option_feedback": {
        "A": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "B": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向用机制解释连接多个信号，愿意做中等强度探索。"
      },
      "option_flags": {}
    },
    {
      "id": "Q115",
      "type": "decision",
      "domain": "自我实验设计 / N-of-1 / 复测 / 停止规则",
      "context": "一次一个变量",
      "discussion": false,
      "redline": false,
      "stem": "你想同时改善睡眠、血糖和训练恢复，手里有补剂、睡眠时间、餐后步行、咖啡因四个变量。你会怎么开始？",
      "options": {
        "A": "一次只改一个变量，先选最可能影响多个目标且低风险的变量。",
        "B": "四个一起上，生活中本来就不可能完全控制变量。",
        "C": "先建立一到两周基线，再决定第一个干预。",
        "D": "请教医生、教练或营养师，帮你排优先级。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "B": {
          "risk_tolerance": 58,
          "intervention_aggressiveness": 70,
          "evidence_threshold": 56,
          "mechanism_confidence": 71,
          "data_orientation": 81,
          "medical_supervision": 41,
          "experiment_discipline": 74,
          "reversibility_preference": 50,
          "commercial_skepticism": 56,
          "frontier_curiosity": 69
        },
        "C": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "D": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        }
      },
      "option_feedback": {
        "A": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "B": "偏向把指标转化为训练或恢复策略，行动速度较快。",
        "C": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "D": "偏向让医生、化验和个人数据共同参与决策。"
      },
      "option_flags": {}
    },
    {
      "id": "Q116",
      "type": "decision",
      "domain": "自我实验设计 / N-of-1 / 复测 / 停止规则",
      "context": "洗脱期",
      "discussion": false,
      "redline": false,
      "stem": "你测试一款睡眠补剂，前两晚有效，后面效果消失。你想立刻换下一款。你会怎么做？",
      "options": {
        "A": "设置停用期，避免把残余效应或期待效应带进下一轮。",
        "B": "马上换，连续优化才不会浪费时间。",
        "C": "把有效的前两晚和失效的后几晚分开分析，寻找情境差异。",
        "D": "先回到睡眠基线，确认问题是否仍存在。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "B": {
          "risk_tolerance": 58,
          "intervention_aggressiveness": 70,
          "evidence_threshold": 56,
          "mechanism_confidence": 71,
          "data_orientation": 81,
          "medical_supervision": 41,
          "experiment_discipline": 74,
          "reversibility_preference": 50,
          "commercial_skepticism": 56,
          "frontier_curiosity": 69
        },
        "C": {
          "risk_tolerance": 61,
          "intervention_aggressiveness": 64,
          "evidence_threshold": 53,
          "mechanism_confidence": 88,
          "data_orientation": 72,
          "medical_supervision": 43,
          "experiment_discipline": 67,
          "reversibility_preference": 48,
          "commercial_skepticism": 54,
          "frontier_curiosity": 84
        },
        "D": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        }
      },
      "option_feedback": {
        "A": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "B": "偏向把指标转化为训练或恢复策略，行动速度较快。",
        "C": "偏向用机制解释连接多个信号，愿意做中等强度探索。",
        "D": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。"
      },
      "option_flags": {}
    },
    {
      "id": "Q117",
      "type": "decision",
      "domain": "自我实验设计 / N-of-1 / 复测 / 停止规则",
      "context": "指标冲突",
      "discussion": true,
      "redline": true,
      "stem": "某干预让 HRV 上升、主观精力变好，但 LDL-C 上升、睡眠中断增加。你会如何做决策？",
      "options": {
        "A": "按长期风险和可逆性排序，不让单个短期收益压过潜在代价。",
        "B": "保留干预，主观精力和 HRV 是当前最有价值的反馈。",
        "C": "降低剂量或频率，测试是否能保留收益、减少代价。",
        "D": "找医生讨论血脂变化是否达到需要处理的程度。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "B": {
          "risk_tolerance": 86,
          "intervention_aggressiveness": 88,
          "evidence_threshold": 34,
          "mechanism_confidence": 82,
          "data_orientation": 66,
          "medical_supervision": 25,
          "experiment_discipline": 51,
          "reversibility_preference": 28,
          "commercial_skepticism": 42,
          "frontier_curiosity": 96
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        }
      },
      "option_feedback": {
        "A": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "B": "偏向前沿干预和快速验证，风险预算明显更高。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向让医生、化验和个人数据共同参与决策。"
      },
      "option_flags": {
        "B": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "Q118",
      "type": "decision",
      "domain": "自我实验设计 / N-of-1 / 复测 / 停止规则",
      "context": "停止规则",
      "discussion": false,
      "redline": true,
      "stem": "你准备尝试一个前沿补剂。开始前，哪条停止规则最符合你的风格？",
      "options": {
        "A": "出现睡眠、心率、肝肾指标或情绪明显恶化就停止，并记录复盘。",
        "B": "除非出现明显不适，否则坚持到周期结束，以免过早打断观察窗口。",
        "C": "先设主要收益指标和安全指标，任何一方越界都暂停。",
        "D": "在医生或药师确认风险后再设置监测和停止条件。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "B": {
          "risk_tolerance": 86,
          "intervention_aggressiveness": 88,
          "evidence_threshold": 34,
          "mechanism_confidence": 82,
          "data_orientation": 66,
          "medical_supervision": 25,
          "experiment_discipline": 51,
          "reversibility_preference": 28,
          "commercial_skepticism": 42,
          "frontier_curiosity": 96
        },
        "C": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "D": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        }
      },
      "option_feedback": {
        "A": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "B": "偏向前沿干预和快速验证，风险预算明显更高。",
        "C": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "D": "偏向让医生、化验和个人数据共同参与决策。"
      },
      "option_flags": {
        "B": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "Q119",
      "type": "decision",
      "domain": "自我实验设计 / N-of-1 / 复测 / 停止规则",
      "context": "多重比较",
      "discussion": false,
      "redline": false,
      "stem": "你每周看 40 个指标，总能找到几项变好。你如何避免把随机波动当作成功？",
      "options": {
        "A": "预先指定主指标和观察指标，不事后挑最好看的结果。",
        "B": "指标多说明信息更完整，综合体感判断即可。",
        "C": "用重复测试和最小有意义变化判断是否真的改善。",
        "D": "减少指标数量，只保留能改变决策的核心项。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "B": {
          "risk_tolerance": 49,
          "intervention_aggressiveness": 38,
          "evidence_threshold": 43,
          "mechanism_confidence": 48,
          "data_orientation": 29,
          "medical_supervision": 37,
          "experiment_discipline": 39,
          "reversibility_preference": 64,
          "commercial_skepticism": 38,
          "frontier_curiosity": 46
        },
        "C": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "D": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        }
      },
      "option_feedback": {
        "A": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "B": "偏向根据体感和生活节奏调整，对量化系统依赖较低。",
        "C": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "D": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。"
      },
      "option_flags": {}
    },
    {
      "id": "Q120",
      "type": "decision",
      "domain": "自我实验设计 / N-of-1 / 复测 / 停止规则",
      "context": "安慰剂效应",
      "discussion": false,
      "redline": false,
      "stem": "你试了昂贵补剂后第一周精神很好，但工作压力也刚好下降。你会如何判断补剂贡献？",
      "options": {
        "A": "做停用和再挑战，看效果是否重复出现。",
        "B": "体感已经足够重要，不必拆得太细。",
        "C": "如果可以，用盲测或让朋友帮忙随机分装。",
        "D": "先把压力变化标注为混杂因素，不急着下结论。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "B": {
          "risk_tolerance": 49,
          "intervention_aggressiveness": 38,
          "evidence_threshold": 43,
          "mechanism_confidence": 48,
          "data_orientation": 29,
          "medical_supervision": 37,
          "experiment_discipline": 39,
          "reversibility_preference": 64,
          "commercial_skepticism": 38,
          "frontier_curiosity": 46
        },
        "C": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "D": {
          "risk_tolerance": 61,
          "intervention_aggressiveness": 64,
          "evidence_threshold": 53,
          "mechanism_confidence": 88,
          "data_orientation": 72,
          "medical_supervision": 43,
          "experiment_discipline": 67,
          "reversibility_preference": 48,
          "commercial_skepticism": 54,
          "frontier_curiosity": 84
        }
      },
      "option_feedback": {
        "A": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "B": "偏向根据体感和生活节奏调整，对量化系统依赖较低。",
        "C": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "D": "偏向用机制解释连接多个信号，愿意做中等强度探索。"
      },
      "option_flags": {}
    },
    {
      "id": "Q121",
      "type": "decision",
      "domain": "自我实验设计 / N-of-1 / 复测 / 停止规则",
      "context": "盲测补剂",
      "discussion": false,
      "redline": false,
      "stem": "你和朋友都想测试镁是否改善睡眠。你会如何让结果更可信？",
      "options": {
        "A": "让第三方随机分装镁和安慰剂，固定睡眠时间和咖啡因。",
        "B": "各自吃一周，看谁睡得更好。",
        "C": "先确认剂型、剂量和胃肠耐受，再决定是否值得盲测。",
        "D": "不做复杂设计，长期感受更接近真实生活。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "B": {
          "risk_tolerance": 58,
          "intervention_aggressiveness": 70,
          "evidence_threshold": 56,
          "mechanism_confidence": 71,
          "data_orientation": 81,
          "medical_supervision": 41,
          "experiment_discipline": 74,
          "reversibility_preference": 50,
          "commercial_skepticism": 56,
          "frontier_curiosity": 69
        },
        "C": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "D": {
          "risk_tolerance": 49,
          "intervention_aggressiveness": 38,
          "evidence_threshold": 43,
          "mechanism_confidence": 48,
          "data_orientation": 29,
          "medical_supervision": 37,
          "experiment_discipline": 39,
          "reversibility_preference": 64,
          "commercial_skepticism": 38,
          "frontier_curiosity": 46
        }
      },
      "option_feedback": {
        "A": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "B": "偏向把指标转化为训练或恢复策略，行动速度较快。",
        "C": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "D": "偏向根据体感和生活节奏调整，对量化系统依赖较低。"
      },
      "option_flags": {}
    },
    {
      "id": "Q122",
      "type": "decision",
      "domain": "自我实验设计 / N-of-1 / 复测 / 停止规则",
      "context": "复测间隔",
      "discussion": false,
      "redline": false,
      "stem": "你调整饮食 10 天后想复测 ApoB、HbA1c、hs-CRP 和维生素 D。你会怎么安排？",
      "options": {
        "A": "按指标变化周期安排复测，不把慢指标测得太频繁。",
        "B": "马上复测，数据越多越安心。",
        "C": "把短期可变指标和慢性指标分开，避免过早下判断。",
        "D": "和医生确认哪些指标需要多久才有解释价值。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        },
        "B": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "C": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "D": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        }
      },
      "option_feedback": {
        "A": "偏向把问题拆成可测变量，用复测和记录来减少误判。",
        "B": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "C": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "D": "偏向让医生、化验和个人数据共同参与决策。"
      },
      "option_flags": {}
    },
    {
      "id": "Q123",
      "type": "decision",
      "domain": "自我实验设计 / N-of-1 / 复测 / 停止规则",
      "context": "自行加量",
      "discussion": false,
      "redline": true,
      "stem": "一个补剂让你前两天睡得很好，第三天效果变弱。你很想把剂量翻倍。你会怎么处理？",
      "options": {
        "A": "先不加量，确认睡眠压力、咖啡因和耐受问题。",
        "B": "翻倍试一次，身体反馈最直接。",
        "C": "查最大安全剂量、相互作用和停用规则，再考虑调整。",
        "D": "停用几天后再挑战，判断是否期待效应或自然波动。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "B": {
          "risk_tolerance": 94,
          "intervention_aggressiveness": 92,
          "evidence_threshold": 25,
          "mechanism_confidence": 76,
          "data_orientation": 56,
          "medical_supervision": 16,
          "experiment_discipline": 34,
          "reversibility_preference": 17,
          "commercial_skepticism": 31,
          "frontier_curiosity": 93
        },
        "C": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "D": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        }
      },
      "option_feedback": {
        "A": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "B": "偏向越过常规边界直接执行，记录为高风险执行倾向。",
        "C": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "D": "偏向把问题拆成可测变量，用复测和记录来减少误判。"
      },
      "option_flags": {
        "B": [
          "high_risk_execution"
        ]
      }
    },
    {
      "id": "Q124",
      "type": "decision",
      "domain": "自我实验设计 / N-of-1 / 复测 / 停止规则",
      "context": "预算约束",
      "discussion": false,
      "redline": false,
      "stem": "你每月只有固定健康预算，但想做 CGM、全套抽血、补剂和教练课。你会怎么排优先级？",
      "options": {
        "A": "先选最能改变下一步行动的项目，而不是最酷的项目。",
        "B": "优先买能产生最多数据的项目。",
        "C": "把基础训练、睡眠环境和必要检测排在前面。",
        "D": "根据当前最大风险点，必要时让专业人士帮忙排序。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "B": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "C": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "D": {
          "risk_tolerance": 37,
          "intervention_aggressiveness": 46,
          "evidence_threshold": 82,
          "mechanism_confidence": 66,
          "data_orientation": 79,
          "medical_supervision": 88,
          "experiment_discipline": 83,
          "reversibility_preference": 73,
          "commercial_skepticism": 78,
          "frontier_curiosity": 51
        }
      },
      "option_feedback": {
        "A": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "B": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "C": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "D": "偏向让医生、化验和个人数据共同参与决策。"
      },
      "option_flags": {}
    },
    {
      "id": "Q125",
      "type": "decision",
      "domain": "自我实验设计 / N-of-1 / 复测 / 停止规则",
      "context": "数据隐私",
      "discussion": true,
      "redline": false,
      "stem": "一个健康 App 可以整合 CGM、睡眠、血液和基因数据，但隐私条款很长，导出也不方便。你会怎么做？",
      "options": {
        "A": "先看数据所有权、导出、删除和第三方共享，再决定是否接入。",
        "B": "接入后体验再说，整合数据的价值更高。",
        "C": "只上传必要数据，敏感数据本地保存。",
        "D": "选择开放格式和可迁移工具，避免被平台锁住。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "B": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "C": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "D": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        }
      },
      "option_feedback": {
        "A": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "B": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "C": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "D": "偏向把问题拆成可测变量，用复测和记录来减少误判。"
      },
      "option_flags": {}
    },
    {
      "id": "Q126",
      "type": "decision",
      "domain": "自我实验设计 / N-of-1 / 复测 / 停止规则",
      "context": "传播性复盘",
      "discussion": true,
      "redline": true,
      "stem": "你做了一个 30 天实验，结果很适合发社交平台，但设计里有多个混杂因素。你会怎么分享？",
      "options": {
        "A": "明确写出设计限制、混杂因素和不代表推荐。",
        "B": "突出前后对比图，传播效果更重要。",
        "C": "只分享方法和个人体验，不夸大因果。",
        "D": "等重复一次结果后再发完整复盘。"
      },
      "option_effects": {
        "A": {
          "risk_tolerance": 31,
          "intervention_aggressiveness": 27,
          "evidence_threshold": 90,
          "mechanism_confidence": 48,
          "data_orientation": 82,
          "medical_supervision": 61,
          "experiment_discipline": 79,
          "reversibility_preference": 84,
          "commercial_skepticism": 93,
          "frontier_curiosity": 41
        },
        "B": {
          "risk_tolerance": 55,
          "intervention_aggressiveness": 61,
          "evidence_threshold": 38,
          "mechanism_confidence": 67,
          "data_orientation": 63,
          "medical_supervision": 33,
          "experiment_discipline": 49,
          "reversibility_preference": 54,
          "commercial_skepticism": 23,
          "frontier_curiosity": 78
        },
        "C": {
          "risk_tolerance": 26,
          "intervention_aggressiveness": 28,
          "evidence_threshold": 66,
          "mechanism_confidence": 56,
          "data_orientation": 50,
          "medical_supervision": 55,
          "experiment_discipline": 66,
          "reversibility_preference": 92,
          "commercial_skepticism": 66,
          "frontier_curiosity": 36
        },
        "D": {
          "risk_tolerance": 43,
          "intervention_aggressiveness": 45,
          "evidence_threshold": 73,
          "mechanism_confidence": 61,
          "data_orientation": 93,
          "medical_supervision": 52,
          "experiment_discipline": 91,
          "reversibility_preference": 75,
          "commercial_skepticism": 68,
          "frontier_curiosity": 58
        }
      },
      "option_feedback": {
        "A": "偏向先怀疑测量、营销和单次波动，再决定是否行动。",
        "B": "偏向接受新工具和产品叙事，容易被体验和便利性推动。",
        "C": "偏向从可逆的生活方式变量入手，降低误伤和长期负担。",
        "D": "偏向把问题拆成可测变量，用复测和记录来减少误判。"
      },
      "option_flags": {
        "B": [
          "redline_if_pushed"
        ]
      }
    },
    {
      "id": "I001",
      "type": "interest",
      "domain": "兴趣画像",
      "stem": "如果接下来只能深入研究一个方向，你最想选哪个？",
      "options": {
        "A": "线粒体、NAD+、能量代谢",
        "B": "CGM、餐后血糖、代谢灵活性",
        "C": "HRV、睡眠、恢复系统",
        "D": "ApoB、血压、心血管风险"
      },
      "interest_map": {
        "A": [
          "MITO"
        ],
        "B": [
          "GLUCOSE"
        ],
        "C": [
          "HRV_SLEEP"
        ],
        "D": [
          "CARDIO"
        ]
      }
    },
    {
      "id": "I002",
      "type": "interest",
      "domain": "兴趣画像",
      "stem": "你最愿意为哪类工具付费？",
      "options": {
        "A": "可穿戴和数据看板",
        "B": "训练测试与教练系统",
        "C": "肠道菌群和饮食分析",
        "D": "皮肤、体态和外观抗衰"
      },
      "interest_map": {
        "A": [
          "DATA"
        ],
        "B": [
          "TRAINING"
        ],
        "C": [
          "GUT"
        ],
        "D": [
          "SKIN_AGE"
        ]
      }
    },
    {
      "id": "I003",
      "type": "interest",
      "domain": "兴趣画像",
      "stem": "哪种内容最容易让你点开并看完？",
      "options": {
        "A": "雷帕霉素、senolytics、肽类前沿",
        "B": "东方生活方式与现代数据结合",
        "C": "ApoB、Lp(a)、血压风险拆解",
        "D": "睡眠结构、HRV 和压力恢复"
      },
      "interest_map": {
        "A": [
          "FRONTIER"
        ],
        "B": [
          "EASTERN"
        ],
        "C": [
          "CARDIO"
        ],
        "D": [
          "HRV_SLEEP"
        ]
      }
    },
    {
      "id": "I004",
      "type": "interest",
      "domain": "兴趣画像",
      "stem": "如果安排一次 90 天自我实验，你更想围绕什么主题？",
      "options": {
        "A": "训练表现和 VO2max",
        "B": "血糖曲线和饮食时机",
        "C": "线粒体能量和疲劳",
        "D": "菌群、炎症和排便"
      },
      "interest_map": {
        "A": [
          "TRAINING"
        ],
        "B": [
          "GLUCOSE"
        ],
        "C": [
          "MITO"
        ],
        "D": [
          "GUT"
        ]
      }
    },
    {
      "id": "I005",
      "type": "interest",
      "domain": "兴趣画像",
      "stem": "你最希望自己的健康报告里新增哪一页？",
      "options": {
        "A": "长期心血管风险地图",
        "B": "恢复、压力和睡眠稳定性",
        "C": "补剂与干预记录看板",
        "D": "皮肤年龄和外观变化追踪"
      },
      "interest_map": {
        "A": [
          "CARDIO"
        ],
        "B": [
          "HRV_SLEEP"
        ],
        "C": [
          "DATA"
        ],
        "D": [
          "SKIN_AGE"
        ]
      }
    },
    {
      "id": "I006",
      "type": "interest",
      "domain": "兴趣画像",
      "stem": "你更想参加哪类线下活动？",
      "options": {
        "A": "Zone 2、力量和运动测试工作坊",
        "B": "冥想、呼吸、茶与节律体验",
        "C": "CGM 餐食实验晚餐",
        "D": "前沿长寿干预圆桌"
      },
      "interest_map": {
        "A": [
          "TRAINING"
        ],
        "B": [
          "EASTERN"
        ],
        "C": [
          "GLUCOSE"
        ],
        "D": [
          "FRONTIER"
        ]
      }
    },
    {
      "id": "I007",
      "type": "interest",
      "domain": "兴趣画像",
      "stem": "哪类问题最困扰你？",
      "options": {
        "A": "明明睡够却恢复差",
        "B": "吃得健康但血糖波动大",
        "C": "体脂不高但血脂指标不好",
        "D": "补剂太多不知道哪些有用"
      },
      "interest_map": {
        "A": [
          "HRV_SLEEP"
        ],
        "B": [
          "GLUCOSE"
        ],
        "C": [
          "CARDIO"
        ],
        "D": [
          "DATA"
        ]
      }
    },
    {
      "id": "I008",
      "type": "interest",
      "domain": "兴趣画像",
      "stem": "你更喜欢哪种学习材料？",
      "options": {
        "A": "机制图和通路解释",
        "B": "N-of-1 实验模板",
        "C": "指南、研究和证据等级",
        "D": "真实案例复盘"
      },
      "interest_map": {
        "A": [
          "MITO"
        ],
        "B": [
          "DATA"
        ],
        "C": [
          "CARDIO"
        ],
        "D": [
          "FRONTIER"
        ]
      }
    },
    {
      "id": "I009",
      "type": "interest",
      "domain": "兴趣画像",
      "stem": "你最想优化的日常状态是？",
      "options": {
        "A": "全天能量和专注",
        "B": "运动能力和体型",
        "C": "情绪稳定和睡眠深度",
        "D": "皮肤状态和年轻感"
      },
      "interest_map": {
        "A": [
          "MITO"
        ],
        "B": [
          "TRAINING"
        ],
        "C": [
          "HRV_SLEEP"
        ],
        "D": [
          "SKIN_AGE"
        ]
      }
    },
    {
      "id": "I010",
      "type": "interest",
      "domain": "兴趣画像",
      "stem": "你最容易长期坚持哪类行为？",
      "options": {
        "A": "餐后散步和饮食顺序",
        "B": "固定睡眠节律和晨间光照",
        "C": "力量训练和有氧周期",
        "D": "冥想、呼吸和热水浴"
      },
      "interest_map": {
        "A": [
          "GLUCOSE"
        ],
        "B": [
          "HRV_SLEEP"
        ],
        "C": [
          "TRAINING"
        ],
        "D": [
          "EASTERN"
        ]
      }
    },
    {
      "id": "I011",
      "type": "interest",
      "domain": "兴趣画像",
      "stem": "你会优先订阅哪类检测？",
      "options": {
        "A": "ApoB、Lp(a)、血压和心血管组合",
        "B": "CGM 和代谢灵活性组合",
        "C": "菌群、炎症和消化组合",
        "D": "表观遗传年龄和端粒组合"
      },
      "interest_map": {
        "A": [
          "CARDIO"
        ],
        "B": [
          "GLUCOSE"
        ],
        "C": [
          "GUT"
        ],
        "D": [
          "MITO"
        ]
      }
    },
    {
      "id": "I012",
      "type": "interest",
      "domain": "兴趣画像",
      "stem": "哪类社群讨论最吸引你参与？",
      "options": {
        "A": "处方级长寿干预的边界",
        "B": "可穿戴数据怎么解读",
        "C": "中医体质和现代指标怎么互译",
        "D": "皮肤抗衰和形象管理"
      },
      "interest_map": {
        "A": [
          "FRONTIER"
        ],
        "B": [
          "DATA"
        ],
        "C": [
          "EASTERN"
        ],
        "D": [
          "SKIN_AGE"
        ]
      }
    },
    {
      "id": "I013",
      "type": "interest",
      "domain": "兴趣画像",
      "stem": "你最想解决哪种“看不见的风险”？",
      "options": {
        "A": "动脉粥样硬化长期风险",
        "B": "慢性炎症和免疫失衡",
        "C": "睡眠呼吸和恢复问题",
        "D": "药物或补剂相互作用"
      },
      "interest_map": {
        "A": [
          "CARDIO"
        ],
        "B": [
          "GUT"
        ],
        "C": [
          "HRV_SLEEP"
        ],
        "D": [
          "FRONTIER"
        ]
      }
    },
    {
      "id": "I014",
      "type": "interest",
      "domain": "兴趣画像",
      "stem": "你最愿意记录哪种数据？",
      "options": {
        "A": "每餐、运动和 CGM 曲线",
        "B": "训练负荷、力量和心率区间",
        "C": "睡眠、HRV、情绪和压力",
        "D": "补剂、化验和症状时间线"
      },
      "interest_map": {
        "A": [
          "GLUCOSE"
        ],
        "B": [
          "TRAINING"
        ],
        "C": [
          "HRV_SLEEP"
        ],
        "D": [
          "DATA"
        ]
      }
    },
    {
      "id": "I015",
      "type": "interest",
      "domain": "兴趣画像",
      "stem": "你最想向专家提问的方向是？",
      "options": {
        "A": "如何降低 ApoB 但不牺牲生活质量",
        "B": "如何判断前沿药物是否值得探索",
        "C": "如何把菌群报告变成可执行方案",
        "D": "如何用呼吸冥想改善恢复"
      },
      "interest_map": {
        "A": [
          "CARDIO"
        ],
        "B": [
          "FRONTIER"
        ],
        "C": [
          "GUT"
        ],
        "D": [
          "EASTERN"
        ]
      }
    },
    {
      "id": "I016",
      "type": "interest",
      "domain": "兴趣画像",
      "stem": "哪种成果最让你有成就感？",
      "options": {
        "A": "VO2max 或力量明显提高",
        "B": "餐后曲线更平稳",
        "C": "睡眠连续性和晨间状态更稳",
        "D": "皮肤、体态和精神面貌更好"
      },
      "interest_map": {
        "A": [
          "TRAINING"
        ],
        "B": [
          "GLUCOSE"
        ],
        "C": [
          "HRV_SLEEP"
        ],
        "D": [
          "SKIN_AGE"
        ]
      }
    },
    {
      "id": "I017",
      "type": "interest",
      "domain": "兴趣画像",
      "stem": "你最想读哪篇深度文章？",
      "options": {
        "A": "NAD+ 前体到底适合谁",
        "B": "CGM 如何避免制造饮食焦虑",
        "C": "ApoB 为什么比 LDL-C 更像决策指标",
        "D": "东方养生如何和可穿戴数据对话"
      },
      "interest_map": {
        "A": [
          "MITO"
        ],
        "B": [
          "GLUCOSE"
        ],
        "C": [
          "CARDIO"
        ],
        "D": [
          "EASTERN"
        ]
      }
    },
    {
      "id": "I018",
      "type": "interest",
      "domain": "兴趣画像",
      "stem": "你的健康好奇心最常从哪里开始？",
      "options": {
        "A": "一个异常化验指标",
        "B": "一个可穿戴趋势",
        "C": "一个前沿机制",
        "D": "一次身体体感变化"
      },
      "interest_map": {
        "A": [
          "CARDIO"
        ],
        "B": [
          "DATA"
        ],
        "C": [
          "FRONTIER"
        ],
        "D": [
          "EASTERN"
        ]
      }
    },
    {
      "id": "I019",
      "type": "interest",
      "domain": "兴趣画像",
      "stem": "你最希望减少哪种不确定性？",
      "options": {
        "A": "补剂有没有真实收益",
        "B": "训练是不是过量或不足",
        "C": "血糖波动是否值得担心",
        "D": "炎症和肠道症状是否有关"
      },
      "interest_map": {
        "A": [
          "DATA"
        ],
        "B": [
          "TRAINING"
        ],
        "C": [
          "GLUCOSE"
        ],
        "D": [
          "GUT"
        ]
      }
    },
    {
      "id": "I020",
      "type": "interest",
      "domain": "兴趣画像",
      "stem": "如果做一次年度计划，你会把哪块放在第一章？",
      "options": {
        "A": "心血管风险和代谢指标",
        "B": "睡眠恢复和压力系统",
        "C": "训练能力和身体组成",
        "D": "皮肤、形象和外观抗衰"
      },
      "interest_map": {
        "A": [
          "CARDIO"
        ],
        "B": [
          "HRV_SLEEP"
        ],
        "C": [
          "TRAINING"
        ],
        "D": [
          "SKIN_AGE"
        ]
      }
    },
    {
      "id": "I021",
      "type": "interest",
      "domain": "兴趣画像",
      "stem": "哪类产品最容易让你产生购买冲动？",
      "options": {
        "A": "高级可穿戴和数据平台",
        "B": "NAD+、线粒体和抗衰补剂",
        "C": "家用桑拿、冷水桶和呼吸课程",
        "D": "菌群检测和个性化益生菌"
      },
      "interest_map": {
        "A": [
          "DATA"
        ],
        "B": [
          "MITO"
        ],
        "C": [
          "EASTERN"
        ],
        "D": [
          "GUT"
        ]
      }
    },
    {
      "id": "I022",
      "type": "interest",
      "domain": "兴趣画像",
      "stem": "你最想建立哪类个人基线？",
      "options": {
        "A": "睡眠、HRV 和晨间状态",
        "B": "餐食、步行和血糖反应",
        "C": "ApoB、血压和家族风险",
        "D": "训练负荷、恢复和表现"
      },
      "interest_map": {
        "A": [
          "HRV_SLEEP"
        ],
        "B": [
          "GLUCOSE"
        ],
        "C": [
          "CARDIO"
        ],
        "D": [
          "TRAINING"
        ]
      }
    },
    {
      "id": "I023",
      "type": "interest",
      "domain": "兴趣画像",
      "stem": "你认为未来一年最值得关注的方向是？",
      "options": {
        "A": "前沿药物和细胞衰老",
        "B": "数据互操作和个人健康 AI",
        "C": "肠道免疫和炎症管理",
        "D": "东方生活方式的量化验证"
      },
      "interest_map": {
        "A": [
          "FRONTIER"
        ],
        "B": [
          "DATA"
        ],
        "C": [
          "GUT"
        ],
        "D": [
          "EASTERN"
        ]
      }
    },
    {
      "id": "I024",
      "type": "interest",
      "domain": "兴趣画像",
      "stem": "当你想分享健康经验时，最想分享哪类内容？",
      "options": {
        "A": "一个严谨的 N-of-1 实验",
        "B": "一个训练周期的变化",
        "C": "一个饮食和 CGM 案例",
        "D": "一个外观和状态改善故事"
      },
      "interest_map": {
        "A": [
          "DATA"
        ],
        "B": [
          "TRAINING"
        ],
        "C": [
          "GLUCOSE"
        ],
        "D": [
          "SKIN_AGE"
        ]
      }
    }
  ]
};
