/* 学业与校历配置 */
(function(MGP){ MGP.data.academy = {
  "version": 1,
  "courses": [
    {
      "id": "lucis-course-1",
      "name": "圣辉基础",
      "departmentId": "lucis",
      "category": "required",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "lucis-room-oratory",
      "magicId": "ars-lucis",
      "growth": {
        "power": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "standard",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 3,
      "code": "ETH-001",
      "sections": [
        {
          "id": "lucis-course-1-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "lucis-room-oratory",
          "meetings": [
            {
              "weekday": 4,
              "slot": 1
            }
          ]
        }
      ]
    },
    {
      "id": "lucis-course-2",
      "name": "治愈术理论与实践",
      "departmentId": "lucis",
      "category": "required",
      "year": 2,
      "prerequisites": [],
      "races": [],
      "roomId": "lucis-room-radiance",
      "magicId": "ars-lucis",
      "growth": {
        "intelligence": 0.25,
        "power": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "paper",
      "professor": "strict",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 3,
      "code": "ETH-002",
      "sections": [
        {
          "id": "lucis-course-2-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "lucis-room-radiance",
          "meetings": [
            {
              "weekday": 5,
              "slot": 1
            }
          ]
        }
      ]
    },
    {
      "id": "lucis-course-3",
      "name": "净化仪式学",
      "departmentId": "lucis",
      "category": "required",
      "year": 3,
      "prerequisites": [],
      "races": [],
      "roomId": "lucis-room-healing",
      "magicId": "ars-lucis",
      "growth": {
        "intelligence": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "lenient",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 3,
      "code": "ETH-003",
      "sections": [
        {
          "id": "lucis-course-3-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "lucis-room-healing",
          "meetings": [
            {
              "weekday": 4,
              "slot": 2
            }
          ]
        }
      ]
    },
    {
      "id": "lucis-course-4",
      "name": "光幕构造学",
      "departmentId": "lucis",
      "category": "required",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "lucis-room-veil",
      "magicId": "ars-lucis",
      "growth": {
        "power": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "random",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 3,
      "code": "ETH-004",
      "sections": [
        {
          "id": "lucis-course-4-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "lucis-room-veil",
          "meetings": [
            {
              "weekday": 5,
              "slot": 2
            }
          ]
        }
      ]
    },
    {
      "id": "lucis-course-5",
      "name": "医疗伦理与疗愈哲学",
      "departmentId": "lucis",
      "category": "elective",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "lucis-room-oratory",
      "magicId": "ars-lucis",
      "growth": {
        "intelligence": 0.25,
        "charm": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "paper",
      "professor": "standard",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 2,
      "code": "ETH-005",
      "sections": [
        {
          "id": "lucis-course-5-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "lucis-room-oratory",
          "meetings": [
            {
              "weekday": 4,
              "slot": 3
            }
          ]
        }
      ]
    },
    {
      "id": "lucis-course-6",
      "name": "高等光学——不可见光谱操控",
      "departmentId": "lucis",
      "category": "elective",
      "year": 2,
      "prerequisites": [],
      "races": [],
      "roomId": "lucis-room-radiance",
      "magicId": "ars-lucis",
      "growth": {
        "power": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "strict",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 2,
      "code": "ETH-006",
      "sections": [
        {
          "id": "lucis-course-6-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "lucis-room-radiance",
          "meetings": [
            {
              "weekday": 5,
              "slot": 3
            }
          ]
        }
      ]
    },
    {
      "id": "lucis-course-7",
      "name": "圣术史",
      "departmentId": "lucis",
      "category": "elective",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "lucis-room-healing",
      "magicId": "ars-lucis",
      "growth": {
        "intelligence": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "written",
      "professor": "lenient",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 2,
      "code": "ETH-007",
      "sections": [
        {
          "id": "lucis-course-7-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "lucis-room-healing",
          "meetings": [
            {
              "weekday": 4,
              "slot": 1
            }
          ]
        }
      ]
    },
    {
      "id": "umbrae-course-1",
      "name": "荫影入门",
      "departmentId": "umbrae",
      "category": "required",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "umbrae-room-shadowstep",
      "magicId": "ars-umbrae",
      "growth": {
        "perception": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "standard",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 3,
      "code": "ETH-008",
      "sections": [
        {
          "id": "umbrae-course-1-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "umbrae-room-shadowstep",
          "meetings": [
            {
              "weekday": 5,
              "slot": 1
            }
          ]
        }
      ]
    },
    {
      "id": "umbrae-course-2",
      "name": "时序术导论",
      "departmentId": "umbrae",
      "category": "required",
      "year": 2,
      "prerequisites": [],
      "races": [],
      "roomId": "umbrae-room-sequence",
      "magicId": "ars-umbrae",
      "growth": {
        "intelligence": 0.25,
        "power": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "written",
      "professor": "strict",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 3,
      "code": "ETH-009",
      "sections": [
        {
          "id": "umbrae-course-2-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "umbrae-room-sequence",
          "meetings": [
            {
              "weekday": 4,
              "slot": 2
            }
          ]
        }
      ]
    },
    {
      "id": "umbrae-course-3",
      "name": "诅咒学——解咒篇",
      "departmentId": "umbrae",
      "category": "required",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "umbrae-room-shadowweave",
      "magicId": "ars-umbrae",
      "growth": {
        "intelligence": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "lenient",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 3,
      "code": "ETH-010",
      "sections": [
        {
          "id": "umbrae-course-3-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "umbrae-room-shadowweave",
          "meetings": [
            {
              "weekday": 5,
              "slot": 2
            }
          ]
        }
      ]
    },
    {
      "id": "umbrae-course-4",
      "name": "念力术基础",
      "departmentId": "umbrae",
      "category": "required",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "umbrae-room-curse",
      "magicId": "ars-umbrae",
      "growth": {
        "perception": 0.25,
        "power": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "random",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 3,
      "code": "ETH-011",
      "sections": [
        {
          "id": "umbrae-course-4-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "umbrae-room-curse",
          "meetings": [
            {
              "weekday": 4,
              "slot": 3
            }
          ]
        }
      ]
    },
    {
      "id": "umbrae-course-5",
      "name": "诅咒学——施咒篇",
      "departmentId": "umbrae",
      "category": "elective",
      "year": 2,
      "prerequisites": [
        "umbrae-course-3"
      ],
      "races": [],
      "roomId": "umbrae-room-shadowstep",
      "magicId": "ars-umbrae",
      "growth": {
        "intelligence": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "standard",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 2,
      "code": "ETH-012",
      "sections": [
        {
          "id": "umbrae-course-5-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "umbrae-room-shadowstep",
          "meetings": [
            {
              "weekday": 5,
              "slot": 3
            }
          ]
        }
      ]
    },
    {
      "id": "umbrae-course-6",
      "name": "暗影美学",
      "departmentId": "umbrae",
      "category": "elective",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "umbrae-room-sequence",
      "magicId": "ars-umbrae",
      "growth": {
        "charm": 0.25,
        "perception": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "paper",
      "professor": "strict",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 2,
      "code": "ETH-013",
      "sections": [
        {
          "id": "umbrae-course-6-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "umbrae-room-sequence",
          "meetings": [
            {
              "weekday": 4,
              "slot": 1
            }
          ]
        }
      ]
    },
    {
      "id": "umbrae-course-7",
      "name": "时序术高等研讨",
      "departmentId": "umbrae",
      "category": "elective",
      "year": 3,
      "prerequisites": [],
      "races": [],
      "roomId": "umbrae-room-shadowweave",
      "magicId": "ars-umbrae",
      "growth": {
        "intelligence": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "written",
      "professor": "lenient",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 2,
      "code": "ETH-014",
      "sections": [
        {
          "id": "umbrae-course-7-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "umbrae-room-shadowweave",
          "meetings": [
            {
              "weekday": 5,
              "slot": 1
            }
          ]
        }
      ]
    },
    {
      "id": "silvae-course-1",
      "name": "草木共鸣入门",
      "departmentId": "silvae",
      "category": "required",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "silvae-room-poplar",
      "magicId": "ars-naturae",
      "growth": {
        "perception": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "standard",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 3,
      "code": "ETH-015",
      "sections": [
        {
          "id": "silvae-course-1-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "silvae-room-poplar",
          "meetings": [
            {
              "weekday": 4,
              "slot": 2
            }
          ]
        }
      ]
    },
    {
      "id": "silvae-course-2",
      "name": "召唤术理论与实践",
      "departmentId": "silvae",
      "category": "required",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "silvae-room-brook",
      "magicId": "ars-naturae",
      "growth": {
        "power": 0.25,
        "charm": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "strict",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 3,
      "code": "ETH-016",
      "sections": [
        {
          "id": "silvae-course-2-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "silvae-room-brook",
          "meetings": [
            {
              "weekday": 5,
              "slot": 2
            }
          ]
        }
      ]
    },
    {
      "id": "silvae-course-3",
      "name": "药草学基础",
      "departmentId": "silvae",
      "category": "required",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "silvae-room-moss",
      "magicId": "ars-naturae",
      "growth": {
        "intelligence": 0.25,
        "perception": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "written",
      "professor": "lenient",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 3,
      "code": "ETH-017",
      "sections": [
        {
          "id": "silvae-course-3-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "silvae-room-moss",
          "meetings": [
            {
              "weekday": 4,
              "slot": 3
            }
          ]
        }
      ]
    },
    {
      "id": "silvae-course-4",
      "name": "高等药草学——复合药剂",
      "departmentId": "silvae",
      "category": "required",
      "year": 3,
      "prerequisites": [],
      "races": [],
      "roomId": "silvae-room-canopy",
      "magicId": "ars-naturae",
      "growth": {
        "intelligence": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "paper",
      "professor": "random",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 3,
      "code": "ETH-018",
      "sections": [
        {
          "id": "silvae-course-4-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "silvae-room-canopy",
          "meetings": [
            {
              "weekday": 5,
              "slot": 3
            }
          ]
        }
      ]
    },
    {
      "id": "silvae-course-5",
      "name": "野性唤醒修炼",
      "departmentId": "silvae",
      "category": "elective",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "silvae-room-poplar",
      "magicId": "ars-naturae",
      "growth": {
        "physique": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "standard",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 2,
      "code": "ETH-019",
      "sections": [
        {
          "id": "silvae-course-5-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "silvae-room-poplar",
          "meetings": [
            {
              "weekday": 4,
              "slot": 1
            }
          ]
        }
      ]
    },
    {
      "id": "silvae-course-6",
      "name": "珍稀魔法植物培育",
      "departmentId": "silvae",
      "category": "elective",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "silvae-room-brook",
      "magicId": "ars-naturae",
      "growth": {
        "perception": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "strict",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 2,
      "code": "ETH-020",
      "sections": [
        {
          "id": "silvae-course-6-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "silvae-room-brook",
          "meetings": [
            {
              "weekday": 5,
              "slot": 1
            }
          ]
        }
      ]
    },
    {
      "id": "silvae-course-7",
      "name": "自然伦理——采补平衡",
      "departmentId": "silvae",
      "category": "elective",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "silvae-room-moss",
      "magicId": "ars-naturae",
      "growth": {
        "intelligence": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "paper",
      "professor": "lenient",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 2,
      "code": "ETH-021",
      "sections": [
        {
          "id": "silvae-course-7-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "silvae-room-moss",
          "meetings": [
            {
              "weekday": 4,
              "slot": 2
            }
          ]
        }
      ]
    },
    {
      "id": "fornacis-course-1",
      "name": "符文基础刻录",
      "departmentId": "fornacis",
      "category": "required",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "fornacis-room-rune",
      "magicId": "ars-fabricae",
      "growth": {
        "intelligence": 0.25,
        "power": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "standard",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 3,
      "code": "ETH-022",
      "sections": [
        {
          "id": "fornacis-course-1-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "fornacis-room-rune",
          "meetings": [
            {
              "weekday": 5,
              "slot": 2
            }
          ]
        }
      ]
    },
    {
      "id": "fornacis-course-2",
      "name": "锻铸入门",
      "departmentId": "fornacis",
      "category": "required",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "fornacis-room-forge",
      "magicId": "ars-fabricae",
      "growth": {
        "physique": 0.25,
        "power": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "strict",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 3,
      "code": "ETH-023",
      "sections": [
        {
          "id": "fornacis-course-2-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "fornacis-room-forge",
          "meetings": [
            {
              "weekday": 4,
              "slot": 3
            }
          ]
        }
      ]
    },
    {
      "id": "fornacis-course-3",
      "name": "附魔术理论与实践",
      "departmentId": "fornacis",
      "category": "required",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "fornacis-room-enchant",
      "magicId": "ars-fabricae",
      "growth": {
        "power": 0.25,
        "intelligence": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "lenient",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 3,
      "code": "ETH-024",
      "sections": [
        {
          "id": "fornacis-course-3-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "fornacis-room-enchant",
          "meetings": [
            {
              "weekday": 5,
              "slot": 3
            }
          ]
        }
      ]
    },
    {
      "id": "fornacis-course-4",
      "name": "解构与鉴定",
      "departmentId": "fornacis",
      "category": "required",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "fornacis-room-inscription",
      "magicId": "ars-fabricae",
      "growth": {
        "perception": 0.25,
        "intelligence": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "paper",
      "professor": "random",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 3,
      "code": "ETH-025",
      "sections": [
        {
          "id": "fornacis-course-4-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "fornacis-room-inscription",
          "meetings": [
            {
              "weekday": 4,
              "slot": 1
            }
          ]
        }
      ]
    },
    {
      "id": "fornacis-course-5",
      "name": "高等符文——阵列设计",
      "departmentId": "fornacis",
      "category": "elective",
      "year": 2,
      "prerequisites": [],
      "races": [],
      "roomId": "fornacis-room-rune",
      "magicId": "ars-fabricae",
      "growth": {
        "intelligence": 0.25,
        "power": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "standard",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 2,
      "code": "ETH-026",
      "sections": [
        {
          "id": "fornacis-course-5-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "fornacis-room-rune",
          "meetings": [
            {
              "weekday": 5,
              "slot": 1
            }
          ]
        }
      ]
    },
    {
      "id": "fornacis-course-6",
      "name": "稀有矿物与特殊合金",
      "departmentId": "fornacis",
      "category": "elective",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "fornacis-room-forge",
      "magicId": "ars-fabricae",
      "growth": {
        "intelligence": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "written",
      "professor": "strict",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 2,
      "code": "ETH-027",
      "sections": [
        {
          "id": "fornacis-course-6-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "fornacis-room-forge",
          "meetings": [
            {
              "weekday": 4,
              "slot": 2
            }
          ]
        }
      ]
    },
    {
      "id": "fornacis-course-7",
      "name": "呈工礼预备课",
      "departmentId": "fornacis",
      "category": "elective",
      "year": 3,
      "prerequisites": [],
      "races": [],
      "roomId": "fornacis-room-enchant",
      "magicId": "ars-fabricae",
      "growth": {
        "power": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "lenient",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 2,
      "code": "ETH-028",
      "sections": [
        {
          "id": "fornacis-course-7-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "fornacis-room-enchant",
          "meetings": [
            {
              "weekday": 5,
              "slot": 2
            }
          ]
        }
      ]
    },
    {
      "id": "mentis-course-1",
      "name": "幻象术入门",
      "departmentId": "mentis",
      "category": "required",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "mentis-room-illusion",
      "magicId": "ars-mentis",
      "growth": {
        "intelligence": 0.25,
        "perception": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "standard",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 3,
      "code": "ETH-029",
      "sections": [
        {
          "id": "mentis-course-1-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "mentis-room-illusion",
          "meetings": [
            {
              "weekday": 4,
              "slot": 3
            }
          ]
        }
      ]
    },
    {
      "id": "mentis-course-2",
      "name": "梦境术导论",
      "departmentId": "mentis",
      "category": "required",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "mentis-room-psionics",
      "magicId": "ars-mentis",
      "growth": {
        "perception": 0.25,
        "charm": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "strict",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 3,
      "code": "ETH-030",
      "sections": [
        {
          "id": "mentis-course-2-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "mentis-room-psionics",
          "meetings": [
            {
              "weekday": 5,
              "slot": 3
            }
          ]
        }
      ]
    },
    {
      "id": "mentis-course-3",
      "name": "魅惑术与伦理",
      "departmentId": "mentis",
      "category": "required",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "mentis-room-sensorium",
      "magicId": "ars-mentis",
      "growth": {
        "charm": 0.25,
        "power": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "paper",
      "professor": "lenient",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 3,
      "code": "ETH-031",
      "sections": [
        {
          "id": "mentis-course-3-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "mentis-room-sensorium",
          "meetings": [
            {
              "weekday": 4,
              "slot": 1
            }
          ]
        }
      ]
    },
    {
      "id": "mentis-course-4",
      "name": "心象投射基础",
      "departmentId": "mentis",
      "category": "required",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "mentis-room-hue",
      "magicId": "ars-mentis",
      "growth": {
        "intelligence": 0.25,
        "perception": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "random",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 3,
      "code": "ETH-032",
      "sections": [
        {
          "id": "mentis-course-4-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "mentis-room-hue",
          "meetings": [
            {
              "weekday": 5,
              "slot": 1
            }
          ]
        }
      ]
    },
    {
      "id": "mentis-course-5",
      "name": "高等幻象——五感欺骗",
      "departmentId": "mentis",
      "category": "elective",
      "year": 2,
      "prerequisites": [],
      "races": [],
      "roomId": "mentis-room-illusion",
      "magicId": "ars-mentis",
      "growth": {
        "perception": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "standard",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 2,
      "code": "ETH-033",
      "sections": [
        {
          "id": "mentis-course-5-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "mentis-room-illusion",
          "meetings": [
            {
              "weekday": 4,
              "slot": 2
            }
          ]
        }
      ]
    },
    {
      "id": "mentis-course-6",
      "name": "梦境维度实践",
      "departmentId": "mentis",
      "category": "elective",
      "year": 2,
      "prerequisites": [],
      "races": [],
      "roomId": "mentis-room-psionics",
      "magicId": "ars-mentis",
      "growth": {
        "perception": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "strict",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 2,
      "code": "ETH-034",
      "sections": [
        {
          "id": "mentis-course-6-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "mentis-room-psionics",
          "meetings": [
            {
              "weekday": 5,
              "slot": 2
            }
          ]
        }
      ]
    },
    {
      "id": "mentis-course-7",
      "name": "精神防御术",
      "departmentId": "mentis",
      "category": "elective",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "mentis-room-sensorium",
      "magicId": "ars-mentis",
      "growth": {
        "power": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "lenient",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 2,
      "code": "ETH-035",
      "sections": [
        {
          "id": "mentis-course-7-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "mentis-room-sensorium",
          "meetings": [
            {
              "weekday": 4,
              "slot": 3
            }
          ]
        }
      ]
    },
    {
      "id": "belli-course-1",
      "name": "体魄强化基础",
      "departmentId": "belli",
      "category": "required",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "belli-room-theory",
      "magicId": "ars-belli",
      "growth": {
        "physique": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "standard",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 3,
      "code": "ETH-036",
      "sections": [
        {
          "id": "belli-course-1-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "belli-room-theory",
          "meetings": [
            {
              "weekday": 5,
              "slot": 3
            }
          ]
        }
      ]
    },
    {
      "id": "belli-course-2",
      "name": "战阵术——小队协作",
      "departmentId": "belli",
      "category": "required",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "belli-room-formation",
      "magicId": "ars-belli",
      "growth": {
        "physique": 0.25,
        "perception": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "strict",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 3,
      "code": "ETH-037",
      "sections": [
        {
          "id": "belli-course-2-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "belli-room-formation",
          "meetings": [
            {
              "weekday": 4,
              "slot": 1
            }
          ]
        }
      ]
    },
    {
      "id": "belli-course-3",
      "name": "龙息控制",
      "departmentId": "belli",
      "category": "required",
      "year": 1,
      "prerequisites": [],
      "races": [
        "dragonborn"
      ],
      "roomId": "belli-room-training",
      "magicId": "ars-belli",
      "growth": {
        "power": 0.25,
        "physique": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "lenient",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 3,
      "code": "ETH-038",
      "sections": [
        {
          "id": "belli-course-3-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "belli-room-training",
          "meetings": [
            {
              "weekday": 5,
              "slot": 1
            }
          ]
        }
      ]
    },
    {
      "id": "belli-course-4",
      "name": "魔抗修炼基础",
      "departmentId": "belli",
      "category": "required",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "belli-room-impact",
      "magicId": "ars-belli",
      "growth": {
        "physique": 0.25,
        "power": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "random",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 3,
      "code": "ETH-039",
      "sections": [
        {
          "id": "belli-course-4-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "belli-room-impact",
          "meetings": [
            {
              "weekday": 4,
              "slot": 2
            }
          ]
        }
      ]
    },
    {
      "id": "belli-course-5",
      "name": "高等战阵——大规模协作",
      "departmentId": "belli",
      "category": "elective",
      "year": 2,
      "prerequisites": [],
      "races": [],
      "roomId": "belli-room-theory",
      "magicId": "ars-belli",
      "growth": {
        "physique": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "standard",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 2,
      "code": "ETH-040",
      "sections": [
        {
          "id": "belli-course-5-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "belli-room-theory",
          "meetings": [
            {
              "weekday": 5,
              "slot": 2
            }
          ]
        }
      ]
    },
    {
      "id": "belli-course-6",
      "name": "格斗术与体术",
      "departmentId": "belli",
      "category": "elective",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "belli-room-formation",
      "magicId": "ars-belli",
      "growth": {
        "physique": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "strict",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 2,
      "code": "ETH-041",
      "sections": [
        {
          "id": "belli-course-6-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "belli-room-formation",
          "meetings": [
            {
              "weekday": 4,
              "slot": 3
            }
          ]
        }
      ]
    },
    {
      "id": "belli-course-7",
      "name": "裂风锦标赛特训",
      "departmentId": "belli",
      "category": "elective",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "belli-room-training",
      "magicId": "ars-belli",
      "growth": {
        "physique": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "lenient",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 2,
      "code": "ETH-042",
      "sections": [
        {
          "id": "belli-course-7-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "belli-room-training",
          "meetings": [
            {
              "weekday": 5,
              "slot": 3
            }
          ]
        }
      ]
    },
    {
      "id": "abyssi-course-1",
      "name": "水流术入门",
      "departmentId": "abyssi",
      "category": "required",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "abyssi-room-tide",
      "magicId": "ars-abyssi",
      "growth": {
        "power": 0.25,
        "perception": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "standard",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 3,
      "code": "ETH-043",
      "sections": [
        {
          "id": "abyssi-course-1-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "abyssi-room-tide",
          "meetings": [
            {
              "weekday": 4,
              "slot": 1
            }
          ]
        }
      ]
    },
    {
      "id": "abyssi-course-2",
      "name": "声波术基础",
      "departmentId": "abyssi",
      "category": "required",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "abyssi-room-acoustics",
      "magicId": "ars-abyssi",
      "growth": {
        "charm": 0.25,
        "power": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "strict",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 3,
      "code": "ETH-044",
      "sections": [
        {
          "id": "abyssi-course-2-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "abyssi-room-acoustics",
          "meetings": [
            {
              "weekday": 5,
              "slot": 1
            }
          ]
        }
      ]
    },
    {
      "id": "abyssi-course-3",
      "name": "毒素学导论",
      "departmentId": "abyssi",
      "category": "required",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "abyssi-room-toxin",
      "magicId": "ars-abyssi",
      "growth": {
        "intelligence": 0.25,
        "perception": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "written",
      "professor": "lenient",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 3,
      "code": "ETH-045",
      "sections": [
        {
          "id": "abyssi-course-3-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "abyssi-room-toxin",
          "meetings": [
            {
              "weekday": 4,
              "slot": 2
            }
          ]
        }
      ]
    },
    {
      "id": "abyssi-course-4",
      "name": "水下魔法实践",
      "departmentId": "abyssi",
      "category": "required",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "abyssi-room-pressure",
      "magicId": "ars-abyssi",
      "growth": {
        "power": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "random",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 3,
      "code": "ETH-046",
      "sections": [
        {
          "id": "abyssi-course-4-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "abyssi-room-pressure",
          "meetings": [
            {
              "weekday": 5,
              "slot": 2
            }
          ]
        }
      ]
    },
    {
      "id": "abyssi-course-5",
      "name": "潮汐共鸣入门",
      "departmentId": "abyssi",
      "category": "elective",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "abyssi-room-tide",
      "magicId": "ars-abyssi",
      "growth": {
        "power": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "standard",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 2,
      "code": "ETH-047",
      "sections": [
        {
          "id": "abyssi-course-5-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "abyssi-room-tide",
          "meetings": [
            {
              "weekday": 4,
              "slot": 3
            }
          ]
        }
      ]
    },
    {
      "id": "abyssi-course-6",
      "name": "鳃息药剂制备",
      "departmentId": "abyssi",
      "category": "elective",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "abyssi-room-acoustics",
      "magicId": "ars-abyssi",
      "growth": {
        "intelligence": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "paper",
      "professor": "strict",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 2,
      "code": "ETH-048",
      "sections": [
        {
          "id": "abyssi-course-6-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "abyssi-room-acoustics",
          "meetings": [
            {
              "weekday": 5,
              "slot": 3
            }
          ]
        }
      ]
    },
    {
      "id": "abyssi-course-7",
      "name": "深海声学",
      "departmentId": "abyssi",
      "category": "elective",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "abyssi-room-toxin",
      "magicId": "ars-abyssi",
      "growth": {
        "intelligence": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "written",
      "professor": "lenient",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 2,
      "code": "ETH-049",
      "sections": [
        {
          "id": "abyssi-course-7-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "abyssi-room-toxin",
          "meetings": [
            {
              "weekday": 4,
              "slot": 1
            }
          ]
        }
      ]
    },
    {
      "id": "stellae-course-1",
      "name": "元素魔法概论",
      "departmentId": "stellae",
      "category": "required",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "stellae-room-elements",
      "magicId": "ars-stellae",
      "growth": {
        "power": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "written",
      "professor": "standard",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 3,
      "code": "ETH-050",
      "sections": [
        {
          "id": "stellae-course-1-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "stellae-room-elements",
          "meetings": [
            {
              "weekday": 5,
              "slot": 1
            }
          ]
        }
      ]
    },
    {
      "id": "stellae-course-2",
      "name": "大地术基础",
      "departmentId": "stellae",
      "category": "required",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "stellae-room-fire",
      "magicId": "ars-stellae",
      "growth": {
        "physique": 0.25,
        "power": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "strict",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 3,
      "code": "ETH-051",
      "sections": [
        {
          "id": "stellae-course-2-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "stellae-room-fire",
          "meetings": [
            {
              "weekday": 4,
              "slot": 2
            }
          ]
        }
      ]
    },
    {
      "id": "stellae-course-3",
      "name": "元素专精",
      "departmentId": "stellae",
      "category": "required",
      "year": 2,
      "prerequisites": [],
      "races": [],
      "roomId": "stellae-room-ice",
      "magicId": "ars-stellae",
      "growth": {
        "power": 0.25,
        "intelligence": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "lenient",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 3,
      "code": "ETH-052",
      "sections": [
        {
          "id": "stellae-course-3-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "stellae-room-ice",
          "meetings": [
            {
              "weekday": 5,
              "slot": 2
            }
          ]
        }
      ]
    },
    {
      "id": "stellae-course-4",
      "name": "跨系魔法理论",
      "departmentId": "stellae",
      "category": "required",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "stellae-room-lightning",
      "magicId": "ars-stellae",
      "growth": {
        "intelligence": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "paper",
      "professor": "random",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 3,
      "code": "ETH-053",
      "sections": [
        {
          "id": "stellae-course-4-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "stellae-room-lightning",
          "meetings": [
            {
              "weekday": 4,
              "slot": 3
            }
          ]
        }
      ]
    },
    {
      "id": "stellae-course-5",
      "name": "元素融合实验",
      "departmentId": "stellae",
      "category": "elective",
      "year": 3,
      "prerequisites": [],
      "races": [],
      "roomId": "stellae-room-elements",
      "magicId": "ars-stellae",
      "growth": {
        "power": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "standard",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 2,
      "code": "ETH-054",
      "sections": [
        {
          "id": "stellae-course-5-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "stellae-room-elements",
          "meetings": [
            {
              "weekday": 5,
              "slot": 3
            }
          ]
        }
      ]
    },
    {
      "id": "stellae-course-6",
      "name": "天体魔法共振观测",
      "departmentId": "stellae",
      "category": "elective",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "stellae-room-fire",
      "magicId": "ars-stellae",
      "growth": {
        "perception": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "practice",
      "professor": "strict",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 2,
      "code": "ETH-055",
      "sections": [
        {
          "id": "stellae-course-6-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "stellae-room-fire",
          "meetings": [
            {
              "weekday": 4,
              "slot": 1
            }
          ]
        }
      ]
    },
    {
      "id": "stellae-course-7",
      "name": "魔力潮汐与气候",
      "departmentId": "stellae",
      "category": "elective",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "stellae-room-ice",
      "magicId": "ars-stellae",
      "growth": {
        "intelligence": 0.25
      },
      "spCost": 8,
      "mpCost": 3,
      "examType": "written",
      "professor": "lenient",
      "eventIds": [
        "question",
        "accident",
        "classmate"
      ],
      "script": "",
      "credits": 2,
      "code": "ETH-056",
      "sections": [
        {
          "id": "stellae-course-7-01",
          "name": "01班",
          "teacher": "学部任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "stellae-room-ice",
          "meetings": [
            {
              "weekday": 5,
              "slot": 1
            }
          ]
        }
      ]
    },
    {
      "id": "general-0",
      "name": "魔法史通论",
      "departmentId": "",
      "category": "general",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "lucis-room-oratory",
      "magicId": "",
      "growth": {
        "intelligence": 0.25
      },
      "spCost": 5,
      "mpCost": 0,
      "examType": "written",
      "professor": "standard",
      "eventIds": [
        "question",
        "classmate"
      ],
      "script": "",
      "credits": 2,
      "code": "ETH-057",
      "sections": [
        {
          "id": "general-0-01",
          "name": "01班",
          "teacher": "通识任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "lucis-room-oratory",
          "meetings": [
            {
              "weekday": 4,
              "slot": 2
            }
          ]
        }
      ]
    },
    {
      "id": "general-1",
      "name": "跨族文化研究",
      "departmentId": "",
      "category": "general",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "umbrae-room-shadowstep",
      "magicId": "",
      "growth": {
        "charm": 0.25,
        "perception": 0.25
      },
      "spCost": 5,
      "mpCost": 0,
      "examType": "paper",
      "professor": "standard",
      "eventIds": [
        "question",
        "classmate"
      ],
      "script": "",
      "credits": 2,
      "code": "ETH-058",
      "sections": [
        {
          "id": "general-1-01",
          "name": "01班",
          "teacher": "通识任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "umbrae-room-shadowstep",
          "meetings": [
            {
              "weekday": 5,
              "slot": 2
            }
          ]
        }
      ]
    },
    {
      "id": "general-2",
      "name": "魔法伦理学",
      "departmentId": "",
      "category": "general",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "silvae-room-poplar",
      "magicId": "",
      "growth": {
        "intelligence": 0.25,
        "charm": 0.25
      },
      "spCost": 5,
      "mpCost": 0,
      "examType": "paper",
      "professor": "standard",
      "eventIds": [
        "question",
        "classmate"
      ],
      "script": "",
      "credits": 2,
      "code": "ETH-059",
      "sections": [
        {
          "id": "general-2-01",
          "name": "01班",
          "teacher": "通识任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "silvae-room-poplar",
          "meetings": [
            {
              "weekday": 4,
              "slot": 3
            }
          ]
        }
      ]
    },
    {
      "id": "general-3",
      "name": "基础体能训练",
      "departmentId": "",
      "category": "general",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "fornacis-room-rune",
      "magicId": "",
      "growth": {
        "physique": 0.25
      },
      "spCost": 5,
      "mpCost": 0,
      "examType": "practice",
      "professor": "standard",
      "eventIds": [
        "question",
        "classmate"
      ],
      "script": "",
      "credits": 2,
      "code": "ETH-060",
      "sections": [
        {
          "id": "general-3-01",
          "name": "01班",
          "teacher": "通识任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "fornacis-room-rune",
          "meetings": [
            {
              "weekday": 5,
              "slot": 3
            }
          ]
        }
      ]
    },
    {
      "id": "general-4",
      "name": "古代语言入门",
      "departmentId": "",
      "category": "general",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "mentis-room-illusion",
      "magicId": "",
      "growth": {
        "intelligence": 0.25
      },
      "spCost": 5,
      "mpCost": 0,
      "examType": "written",
      "professor": "standard",
      "eventIds": [
        "question",
        "classmate"
      ],
      "script": "",
      "credits": 2,
      "code": "ETH-061",
      "sections": [
        {
          "id": "general-4-01",
          "name": "01班",
          "teacher": "通识任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "mentis-room-illusion",
          "meetings": [
            {
              "weekday": 4,
              "slot": 1
            }
          ]
        }
      ]
    },
    {
      "id": "general-5",
      "name": "学院生存指南",
      "departmentId": "",
      "category": "general",
      "year": 1,
      "prerequisites": [],
      "races": [],
      "roomId": "belli-room-theory",
      "magicId": "",
      "growth": {
        "perception": 0.25
      },
      "spCost": 5,
      "mpCost": 0,
      "examType": "paper",
      "professor": "standard",
      "eventIds": [
        "question",
        "classmate"
      ],
      "script": "",
      "credits": 2,
      "code": "ETH-062",
      "sections": [
        {
          "id": "general-5-01",
          "name": "01班",
          "teacher": "通识任课教师",
          "capacity": 40,
          "weekStart": 1,
          "weekEnd": 16,
          "roomId": "belli-room-theory",
          "meetings": [
            {
              "weekday": 5,
              "slot": 1
            }
          ]
        }
      ]
    }
  ],
  "schedule": {
    "requiredPerWeek": 6,
    "electiveLimit": 2,
    "generalLimit": 1,
    "preferredLocalRatio": 0.7,
    "classSlots": [
      1,
      2
    ],
    "schoolDays": [
      1,
      2,
      3,
      4,
      5
    ],
    "selectionWeeks": 2
  },
  "classroomEvents": [
    {
      "id": "question",
      "name": "教授提问",
      "chance": 0.18,
      "kind": "question",
      "attribute": "intelligence",
      "threshold": 12,
      "growth": 0.15,
      "script": ""
    },
    {
      "id": "accident",
      "name": "课堂意外",
      "chance": 0.08,
      "kind": "accident",
      "attribute": "perception",
      "threshold": 12,
      "hpLoss": 3,
      "script": ""
    },
    {
      "id": "classmate",
      "name": "同学互动",
      "chance": 0.15,
      "kind": "classmate",
      "attribute": "charm",
      "threshold": 10,
      "growth": 0.1,
      "script": ""
    }
  ],
  "discipline": {
    "base": {
      "human": 0.15,
      "elf": 0.2,
      "vampire": 0.15,
      "dwarf": 0.12,
      "merfolk": 0.18,
      "orc": 0.2,
      "darkelf": 0.07,
      "halfling": 0.1,
      "dragonborn": 0.23,
      "fey": 0.09,
      "mixed": 0.15
    },
    "professors": {
      "strict": 0.1,
      "standard": 0,
      "lenient": -0.08,
      "random": 0
    },
    "randomMin": -0.05,
    "randomMax": 0.15,
    "min": 0.03,
    "max": 0.5,
    "caughtWeight": 0.4,
    "noticeWeight": 0.4,
    "ignoredWeight": 0.2,
    "interview": 3,
    "penalty": 6,
    "attendanceMinimum": 0.7,
    "attendanceScoreCap": 59,
    "racialSpecials": {
      "vampire": 0.2,
      "orc": 0.25,
      "halfling": 0.08
    },
    "dwarfConsecutive": 3,
    "darkelfOutdoor": 0.05
  },
  "exams": {
    "midtermWeek": 8,
    "finalWeek": 16,
    "weights": {
      "regular": 0.4,
      "midterm": 0.25,
      "final": 0.35
    },
    "grades": {
      "excellent": 90,
      "good": 75,
      "pass": 60
    },
    "baseScore": 40,
    "abilityFactor": 2,
    "practiceFactor": 1.5,
    "paperFactor": 1.5,
    "randomRange": 8,
    "practiceFailureRate": 0.05,
    "failurePenalty": 15,
    "retestScore": 60,
    "gradeYearSemesters": 2
  },
  "rewards": {
    "attendanceGoldMin": 3,
    "attendanceGoldMax": 5,
    "excellentGold": 50,
    "excellentCrystals": 3,
    "passGold": 20,
    "attendanceReputation": 0.1
  },
  "calendar": {
    "year": 1,
    "month": 9,
    "day": 1,
    "monthsPerYear": 12,
    "daysPerMonth": 30,
    "era": "银叶纪年"
  },
  "vacations": {
    "enabled": true,
    "terms": [
      {
        "name": "秋季学期",
        "month": 9,
        "day": 1
      },
      {
        "name": "春季学期",
        "month": 3,
        "day": 1
      }
    ],
    "winterName": "寒假",
    "summerName": "暑假"
  }
}; })(window.MGP);
