/* 核心框架配置：由编辑器管理 */
(function(MGP){ MGP.data.gameplay = {
  "version": 1,
  "time": {
    "slots": [
      "清晨",
      "上午",
      "下午",
      "傍晚",
      "夜间"
    ],
    "daysPerWeek": 7,
    "weeksPerSemester": 16,
    "startDay": 1,
    "startSlot": 1
  },
  "resources": {
    "hp": 100,
    "mp": 100,
    "sp": 100,
    "dragonMpMultiplier": 1.25
  },
  "abilityNames": {
    "intelligence": "智力",
    "power": "法力",
    "physique": "体魄",
    "charm": "魅力",
    "perception": "感知"
  },
  "races": {
    "human": {
      "stats": {
        "intelligence": 10,
        "power": 10,
        "physique": 10,
        "charm": 10,
        "perception": 10
      },
      "affinity": {},
      "talents": "跨学部学习不衰减；无自选亲和"
    },
    "elf": {
      "stats": {
        "intelligence": 12,
        "power": 13,
        "physique": 9,
        "charm": 10,
        "perception": 12
      },
      "affinity": {
        "ars-naturae": 0.3,
        "ars-lucis": 0.2,
        "ars-umbrae": -0.15
      },
      "talents": "自然 +30%、光明 +20%；暗系排斥"
    },
    "vampire": {
      "stats": {
        "intelligence": 10,
        "power": 14,
        "physique": 8,
        "charm": 12,
        "perception": 11
      },
      "affinity": {
        "ars-umbrae": 0.35,
        "ars-lucis": -0.25
      },
      "talents": "暗系 +35%、时序 +20%、念力 +15%；光系 -25%"
    },
    "dwarf": {
      "stats": {
        "intelligence": 11,
        "power": 9,
        "physique": 13,
        "charm": 9,
        "perception": 10
      },
      "affinity": {},
      "talents": "符文 +40%、土系 +25%、锻铸 +35%"
    },
    "merfolk": {
      "stats": {
        "intelligence": 10,
        "power": 11,
        "physique": 8,
        "charm": 13,
        "perception": 12
      },
      "affinity": {},
      "talents": "水系 +40%、幻象 +30%、声波 +35%；火系 -15%"
    },
    "orc": {
      "stats": {
        "intelligence": 8,
        "power": 11,
        "physique": 15,
        "charm": 8,
        "perception": 10
      },
      "affinity": {
        "ars-belli": 0.3,
        "ars-mentis": -0.2
      },
      "talents": "体魄 +35%、大地 +20%、战阵 +30%；念力、幻象 -20%"
    },
    "darkelf": {
      "stats": {
        "intelligence": 12,
        "power": 11,
        "physique": 8,
        "charm": 9,
        "perception": 14
      },
      "affinity": {
        "ars-umbrae": 0.3,
        "ars-lucis": -0.4
      },
      "talents": "暗系 +30%、毒素 +40%、幻象 +20%；光系 -40%"
    },
    "halfling": {
      "stats": {
        "intelligence": 11,
        "power": 10,
        "physique": 7,
        "charm": 13,
        "perception": 12
      },
      "affinity": {
        "ars-naturae": 0.15
      },
      "talents": "召唤 +20%、自然 +15%"
    },
    "dragonborn": {
      "stats": {
        "intelligence": 9,
        "power": 14,
        "physique": 12,
        "charm": 10,
        "perception": 9
      },
      "affinity": {},
      "talents": "MP 上限 +25%；龙系细分后续开放"
    },
    "fey": {
      "stats": {
        "intelligence": 10,
        "power": 11,
        "physique": 6,
        "charm": 15,
        "perception": 12
      },
      "affinity": {},
      "talents": "魅惑 +45%、梦境 +40%、幻象 +30%；直接破坏性魔法 -20%"
    }
  },
  "departmentMagic": {
    "lucis": "ars-lucis",
    "umbrae": "ars-umbrae",
    "silvae": "ars-naturae",
    "fornacis": "ars-fabricae",
    "mentis": "ars-mentis",
    "belli": "ars-belli",
    "abyssi": "ars-abyssi",
    "stellae": "ars-stellae"
  },
  "offDepartmentEfficiency": 0.7,
  "actions": {
    "rest": {
      "label": "歇息片刻",
      "timeCost": 1,
      "effects": {
        "sp": 20,
        "mp": 10,
        "hp": 5
      }
    }
  },
  "locations": {
    "plaza": {
      "label": "观察四周",
      "timeCost": 0,
      "script": "plaza-notice",
      "discoveryText": "你留意着周围来往的人影。"
    },
    "avenue": {
      "label": "观察四周",
      "timeCost": 0,
      "script": "",
      "discoveryText": "你留意着周围来往的人影。"
    },
    "garden": {
      "label": "观察四周",
      "timeCost": 0,
      "script": "garden-rest",
      "discoveryText": "你留意着周围来往的人影。"
    },
    "field": {
      "label": "观察四周",
      "timeCost": 0,
      "script": "field-run",
      "discoveryText": "你留意着周围来往的人影。"
    },
    "corridor": {
      "label": "观察四周",
      "timeCost": 0,
      "script": "corridor-walk",
      "discoveryText": "你留意着周围来往的人影。"
    },
    "bath": {
      "label": "观察四周",
      "timeCost": 0,
      "script": "bath-rest",
      "discoveryText": "你留意着周围来往的人影。"
    },
    "library": {
      "label": "观察四周",
      "timeCost": 0,
      "script": "library-book",
      "discoveryText": "你留意着周围来往的人影。"
    },
    "hall": {
      "label": "观察四周",
      "timeCost": 0,
      "script": "",
      "discoveryText": "你留意着周围来往的人影。"
    }
  },
  "npcs": [
    {
      "id": "senior",
      "name": "陌生学姐",
      "description": "银叶大道上遇到的学姐。",
      "locations": [
        "avenue"
      ],
      "slots": [
        0,
        1,
        2,
        3
      ],
      "probability": 0.65,
      "greeting": [
        {
          "speaker": "陌生学姐",
          "text": "又见面了。今天在学院里过得怎么样？"
        }
      ],
      "interactions": [
        {
          "id": "chat",
          "label": "闲聊",
          "timeCost": 1,
          "spCost": 5,
          "affection": 2,
          "lines": [
            {
              "speaker": "陌生学姐",
              "text": "别急着把所有路都记住。走得多了，总会熟悉起来。"
            }
          ]
        },
        {
          "id": "ask",
          "label": "询问学院",
          "timeCost": 1,
          "spCost": 5,
          "affection": 1,
          "script": "avenue-senior"
        }
      ]
    },
    {
      "id": "clerk",
      "name": "柜台",
      "description": "学生事务大厅的办事人员。",
      "locations": [
        "hall"
      ],
      "slots": [
        1,
        2,
        3
      ],
      "probability": 0.8,
      "greeting": [
        {
          "speaker": "柜台",
          "text": "你好，有什么需要帮忙的吗？"
        }
      ],
      "interactions": [
        {
          "id": "chat",
          "label": "闲聊",
          "timeCost": 1,
          "spCost": 5,
          "affection": 2,
          "lines": [
            {
              "speaker": "柜台",
              "text": "开学这几天总是忙些。你也记得找时间休息。"
            }
          ]
        },
        {
          "id": "ask",
          "label": "询问学院",
          "timeCost": 1,
          "spCost": 5,
          "affection": 1,
          "script": "hall-ask"
        }
      ]
    }
  ]
}; })(window.MGP);
