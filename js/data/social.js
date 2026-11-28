/* P1社交、社团、节日与事件配置；人物专属剧情待创作。 */
(function(MGP){ MGP.data.social = {
  "version": 1,
  "levels": [
    {
      "id": "hostile",
      "name": "敌对",
      "min": -100,
      "max": -41
    },
    {
      "id": "dislike",
      "name": "反感",
      "min": -40,
      "max": -11
    },
    {
      "id": "stranger",
      "name": "陌生",
      "min": -10,
      "max": 10
    },
    {
      "id": "familiar",
      "name": "熟识",
      "min": 11,
      "max": 40
    },
    {
      "id": "friendly",
      "name": "友好",
      "min": 41,
      "max": 70
    },
    {
      "id": "bestFriend",
      "name": "挚友",
      "min": 71,
      "max": 100
    }
  ],
  "romanceThreshold": 71,
  "clubLimit": 2,
  "clubFee": 10,
  "charmBonusPerPoint": 0.01,
  "charmBonusCap": 0.3,
  "profiles": [
    {
      "id": "senior",
      "raceId": "",
      "departmentId": "",
      "romanceEligible": false,
      "romanceEventId": "",
      "initialAffection": 0,
      "schedule": []
    },
    {
      "id": "clerk",
      "raceId": "",
      "departmentId": "",
      "romanceEligible": false,
      "romanceEventId": "",
      "initialAffection": 0,
      "schedule": []
    }
  ],
  "dialogues": [],
  "items": [
    {
      "id": "star-badge",
      "name": "星辰祭纪念徽",
      "kind": "keepsake",
      "effect": {}
    },
    {
      "id": "winter-flask",
      "name": "冬焰小瓶",
      "kind": "consumable",
      "effect": {
        "sp": 20
      }
    },
    {
      "id": "green-potion",
      "name": "绿集限定药剂",
      "kind": "consumable",
      "effect": {
        "mp": 20
      }
    },
    {
      "id": "echo-token",
      "name": "回声之音",
      "kind": "keepsake",
      "effect": {}
    }
  ],
  "clubs": [
    {
      "id": "debate",
      "name": "银羽辩论社",
      "description": "",
      "conditions": {
        "mode": "all",
        "rules": [
          {
            "field": "intelligence",
            "op": "gte",
            "value": 15
          }
        ]
      },
      "locationId": "library",
      "weekday": 5,
      "slot": 3,
      "everyWeeks": 2,
      "duringVacation": false,
      "npcIds": [],
      "ranks": [
        {
          "name": "新成员",
          "attendance": 0
        },
        {
          "name": "正式成员",
          "attendance": 3
        },
        {
          "name": "骨干",
          "attendance": 8
        },
        {
          "name": "社长候选",
          "attendance": 16
        }
      ],
      "activity": {
        "label": "参加社团活动",
        "timeCost": 1,
        "spCost": 8,
        "growth": {
          "intelligence": 0.2,
          "charm": 0.2
        },
        "affection": 2,
        "script": ""
      },
      "allyAllowed": false
    },
    {
      "id": "market",
      "name": "绿集商会",
      "description": "",
      "conditions": {
        "mode": "all",
        "rules": []
      },
      "locationId": "silvae-special",
      "weekday": 5,
      "slot": 3,
      "everyWeeks": 1,
      "duringVacation": false,
      "npcIds": [],
      "ranks": [
        {
          "name": "新成员",
          "attendance": 0
        },
        {
          "name": "正式成员",
          "attendance": 3
        },
        {
          "name": "骨干",
          "attendance": 8
        },
        {
          "name": "社长候选",
          "attendance": 16
        }
      ],
      "activity": {
        "label": "参加社团活动",
        "timeCost": 1,
        "spCost": 8,
        "growth": {
          "intelligence": 0.2,
          "perception": 0.2
        },
        "affection": 2,
        "script": ""
      },
      "allyAllowed": false
    },
    {
      "id": "athletics",
      "name": "裂风竞技会",
      "description": "",
      "conditions": {
        "mode": "all",
        "rules": [
          {
            "field": "physique",
            "op": "gte",
            "value": 15
          }
        ]
      },
      "locationId": "belli-special",
      "weekday": 5,
      "slot": 3,
      "everyWeeks": 1,
      "duringVacation": false,
      "npcIds": [],
      "ranks": [
        {
          "name": "新成员",
          "attendance": 0
        },
        {
          "name": "正式成员",
          "attendance": 3
        },
        {
          "name": "骨干",
          "attendance": 8
        },
        {
          "name": "社长候选",
          "attendance": 16
        }
      ],
      "activity": {
        "label": "参加社团活动",
        "timeCost": 1,
        "spCost": 8,
        "growth": {
          "physique": 0.4
        },
        "affection": 2,
        "script": ""
      },
      "allyAllowed": false
    },
    {
      "id": "theatre",
      "name": "月弧剧社",
      "description": "",
      "conditions": {
        "mode": "all",
        "rules": [
          {
            "field": "charm",
            "op": "gte",
            "value": 12
          }
        ]
      },
      "locationId": "garden",
      "weekday": 5,
      "slot": 3,
      "everyWeeks": 1,
      "duringVacation": false,
      "npcIds": [],
      "ranks": [
        {
          "name": "新成员",
          "attendance": 0
        },
        {
          "name": "正式成员",
          "attendance": 3
        },
        {
          "name": "骨干",
          "attendance": 8
        },
        {
          "name": "社长候选",
          "attendance": 16
        }
      ],
      "activity": {
        "label": "参加社团活动",
        "timeCost": 1,
        "spCost": 8,
        "growth": {
          "charm": 0.2,
          "perception": 0.2
        },
        "affection": 2,
        "script": ""
      },
      "allyAllowed": false
    },
    {
      "id": "rima",
      "name": "裂隙会",
      "description": "",
      "conditions": {
        "mode": "all",
        "rules": [
          {
            "field": "raceId",
            "op": "eq",
            "value": "mixed"
          }
        ]
      },
      "locationId": "avenue",
      "weekday": 5,
      "slot": 3,
      "everyWeeks": 1,
      "duringVacation": false,
      "npcIds": [],
      "ranks": [
        {
          "name": "新成员",
          "attendance": 0
        },
        {
          "name": "正式成员",
          "attendance": 3
        },
        {
          "name": "骨干",
          "attendance": 8
        },
        {
          "name": "社长候选",
          "attendance": 16
        }
      ],
      "activity": {
        "label": "参加社团活动",
        "timeCost": 1,
        "spCost": 8,
        "growth": {
          "charm": 0.4
        },
        "affection": 2,
        "script": ""
      },
      "allyAllowed": true
    },
    {
      "id": "explorers",
      "name": "星隐探索社",
      "description": "",
      "conditions": {
        "mode": "all",
        "rules": [
          {
            "field": "perception",
            "op": "gte",
            "value": 12
          }
        ]
      },
      "locationId": "stellae-special-tower",
      "weekday": 5,
      "slot": 3,
      "everyWeeks": 1,
      "duringVacation": false,
      "npcIds": [],
      "ranks": [
        {
          "name": "新成员",
          "attendance": 0
        },
        {
          "name": "正式成员",
          "attendance": 3
        },
        {
          "name": "骨干",
          "attendance": 8
        },
        {
          "name": "社长候选",
          "attendance": 16
        }
      ],
      "activity": {
        "label": "参加社团活动",
        "timeCost": 1,
        "spCost": 8,
        "growth": {
          "perception": 0.2,
          "physique": 0.2
        },
        "affection": 2,
        "script": ""
      },
      "allyAllowed": false
    },
    {
      "id": "writers",
      "name": "墨渊笔会",
      "description": "",
      "conditions": {
        "mode": "all",
        "rules": [
          {
            "field": "intelligence",
            "op": "gte",
            "value": 12
          }
        ]
      },
      "locationId": "umbrae-library",
      "weekday": 5,
      "slot": 3,
      "everyWeeks": 1,
      "duringVacation": false,
      "npcIds": [],
      "ranks": [
        {
          "name": "新成员",
          "attendance": 0
        },
        {
          "name": "正式成员",
          "attendance": 3
        },
        {
          "name": "骨干",
          "attendance": 8
        },
        {
          "name": "社长候选",
          "attendance": 16
        }
      ],
      "activity": {
        "label": "参加社团活动",
        "timeCost": 1,
        "spCost": 8,
        "growth": {
          "intelligence": 0.4
        },
        "affection": 2,
        "script": ""
      },
      "allyAllowed": false
    }
  ],
  "events": [
    {
      "id": "stars",
      "name": "星辰祭",
      "category": "festival",
      "enabled": true,
      "trigger": "annual",
      "month": 9,
      "day": 15,
      "duration": 2,
      "week": 1,
      "weekday": 1,
      "semesterParity": "any",
      "locationId": "plaza",
      "slots": [
        1,
        2,
        3,
        4
      ],
      "timeCost": 1,
      "spCost": 5,
      "probability": 1,
      "weight": 1,
      "seasons": [],
      "conditions": {
        "mode": "all",
        "rules": []
      },
      "frequency": "year",
      "suspendClasses": true,
      "suspendedDepartments": [],
      "script": "",
      "outcomeOptions": [],
      "effects": {
        "growth": {},
        "affection": 0,
        "npcId": "",
        "allMet": false,
        "reputation": {
          "own": 5
        },
        "items": {
          "star-badge": 1
        },
        "gold": 0,
        "flags": []
      },
      "description": "",
      "seasonWeights": {
        "spring": 1,
        "summer": 1,
        "autumn": 1,
        "winter": 1
      },
      "slotWeights": {
        "0": 1,
        "1": 1,
        "2": 1,
        "3": 1,
        "4": 1
      }
    },
    {
      "id": "winter",
      "name": "冬焰夜",
      "category": "festival",
      "enabled": true,
      "trigger": "annual",
      "month": 12,
      "day": 1,
      "duration": 1,
      "week": 1,
      "weekday": 1,
      "semesterParity": "any",
      "locationId": "plaza",
      "slots": [
        3,
        4
      ],
      "timeCost": 1,
      "spCost": 5,
      "probability": 1,
      "weight": 1,
      "seasons": [],
      "conditions": {
        "mode": "all",
        "rules": []
      },
      "frequency": "year",
      "suspendClasses": false,
      "suspendedDepartments": [],
      "script": "",
      "outcomeOptions": [],
      "effects": {
        "growth": {},
        "affection": 10,
        "npcId": "",
        "allMet": false,
        "reputation": {},
        "items": {
          "winter-flask": 1
        },
        "gold": 0,
        "flags": []
      },
      "description": "",
      "seasonWeights": {
        "spring": 1,
        "summer": 1,
        "autumn": 1,
        "winter": 1
      },
      "slotWeights": {
        "0": 1,
        "1": 1,
        "2": 1,
        "3": 1,
        "4": 1
      }
    },
    {
      "id": "green",
      "name": "绿集",
      "category": "festival",
      "enabled": true,
      "trigger": "annual",
      "month": 3,
      "day": 29,
      "duration": 3,
      "week": 1,
      "weekday": 1,
      "semesterParity": "any",
      "locationId": "silvae-special",
      "slots": [
        1,
        2,
        3
      ],
      "timeCost": 1,
      "spCost": 5,
      "probability": 1,
      "weight": 1,
      "seasons": [],
      "conditions": {
        "mode": "all",
        "rules": []
      },
      "frequency": "year",
      "suspendClasses": true,
      "suspendedDepartments": [],
      "script": "",
      "outcomeOptions": [],
      "effects": {
        "growth": {},
        "affection": 0,
        "npcId": "",
        "allMet": false,
        "reputation": {
          "silvae": 8
        },
        "items": {
          "green-potion": 1
        },
        "gold": 0,
        "flags": []
      },
      "description": "",
      "seasonWeights": {
        "spring": 1,
        "summer": 1,
        "autumn": 1,
        "winter": 1
      },
      "slotWeights": {
        "0": 1,
        "1": 1,
        "2": 1,
        "3": 1,
        "4": 1
      }
    },
    {
      "id": "tournament",
      "name": "裂风锦标赛",
      "category": "festival",
      "enabled": true,
      "trigger": "annual",
      "month": 5,
      "day": 18,
      "duration": 5,
      "week": 1,
      "weekday": 1,
      "semesterParity": "any",
      "locationId": "belli-special",
      "slots": [
        1,
        2,
        3
      ],
      "timeCost": 1,
      "spCost": 5,
      "probability": 1,
      "weight": 1,
      "seasons": [],
      "conditions": {
        "mode": "all",
        "rules": []
      },
      "frequency": "year",
      "suspendClasses": true,
      "suspendedDepartments": [],
      "script": "",
      "outcomeOptions": [],
      "effects": {
        "growth": {
          "physique": 0.5
        },
        "affection": 0,
        "npcId": "",
        "allMet": false,
        "reputation": {},
        "items": {},
        "gold": 0,
        "flags": []
      },
      "description": "",
      "seasonWeights": {
        "spring": 1,
        "summer": 1,
        "autumn": 1,
        "winter": 1
      },
      "slotWeights": {
        "0": 1,
        "1": 1,
        "2": 1,
        "3": 1,
        "4": 1
      }
    },
    {
      "id": "echo",
      "name": "回声祭",
      "category": "festival",
      "enabled": true,
      "trigger": "annual",
      "month": 6,
      "day": 9,
      "duration": 2,
      "week": 1,
      "weekday": 1,
      "semesterParity": "any",
      "locationId": "garden",
      "slots": [
        3,
        4
      ],
      "timeCost": 1,
      "spCost": 5,
      "probability": 1,
      "weight": 1,
      "seasons": [],
      "conditions": {
        "mode": "all",
        "rules": []
      },
      "frequency": "year",
      "suspendClasses": false,
      "suspendedDepartments": [],
      "script": "",
      "outcomeOptions": [],
      "effects": {
        "growth": {},
        "affection": 3,
        "npcId": "",
        "allMet": true,
        "reputation": {},
        "items": {
          "echo-token": 1
        },
        "gold": 0,
        "flags": []
      },
      "description": "",
      "seasonWeights": {
        "spring": 1,
        "summer": 1,
        "autumn": 1,
        "winter": 1
      },
      "slotWeights": {
        "0": 1,
        "1": 1,
        "2": 1,
        "3": 1,
        "4": 1
      }
    },
    {
      "id": "welcome",
      "name": "新生欢迎会",
      "category": "campus",
      "enabled": true,
      "trigger": "term",
      "month": 1,
      "day": 1,
      "duration": 1,
      "week": 1,
      "weekday": 5,
      "semesterParity": "any",
      "locationId": "hall",
      "slots": [
        3
      ],
      "timeCost": 1,
      "spCost": 5,
      "probability": 1,
      "weight": 1,
      "seasons": [],
      "conditions": {
        "mode": "all",
        "rules": []
      },
      "frequency": "semester",
      "suspendClasses": false,
      "suspendedDepartments": [],
      "script": "",
      "outcomeOptions": [],
      "effects": {
        "growth": {
          "charm": 0.2
        },
        "affection": 0,
        "npcId": "",
        "allMet": false,
        "reputation": {},
        "items": {},
        "gold": 0,
        "flags": []
      },
      "description": "",
      "seasonWeights": {
        "spring": 1,
        "summer": 1,
        "autumn": 1,
        "winter": 1
      },
      "slotWeights": {
        "0": 1,
        "1": 1,
        "2": 1,
        "3": 1,
        "4": 1
      }
    },
    {
      "id": "exhibition",
      "name": "魔法展览日",
      "category": "campus",
      "enabled": true,
      "trigger": "term",
      "month": 1,
      "day": 1,
      "duration": 1,
      "week": 12,
      "weekday": 5,
      "semesterParity": "any",
      "locationId": "plaza",
      "slots": [
        2
      ],
      "timeCost": 1,
      "spCost": 5,
      "probability": 1,
      "weight": 1,
      "seasons": [],
      "conditions": {
        "mode": "all",
        "rules": []
      },
      "frequency": "semester",
      "suspendClasses": false,
      "suspendedDepartments": [],
      "script": "",
      "outcomeOptions": [],
      "effects": {
        "growth": {
          "charm": 0.2
        },
        "affection": 0,
        "npcId": "",
        "allMet": false,
        "reputation": {},
        "items": {},
        "gold": 0,
        "flags": []
      },
      "description": "",
      "seasonWeights": {
        "spring": 1,
        "summer": 1,
        "autumn": 1,
        "winter": 1
      },
      "slotWeights": {
        "0": 1,
        "1": 1,
        "2": 1,
        "3": 1,
        "4": 1
      }
    },
    {
      "id": "performance",
      "name": "月弧台公演",
      "category": "campus",
      "enabled": true,
      "trigger": "term",
      "month": 1,
      "day": 1,
      "duration": 1,
      "week": 15,
      "weekday": 5,
      "semesterParity": "any",
      "locationId": "garden",
      "slots": [
        3
      ],
      "timeCost": 1,
      "spCost": 5,
      "probability": 1,
      "weight": 1,
      "seasons": [],
      "conditions": {
        "mode": "all",
        "rules": []
      },
      "frequency": "semester",
      "suspendClasses": false,
      "suspendedDepartments": [],
      "script": "",
      "outcomeOptions": [],
      "effects": {
        "growth": {
          "charm": 0.2
        },
        "affection": 0,
        "npcId": "",
        "allMet": false,
        "reputation": {},
        "items": {},
        "gold": 0,
        "flags": []
      },
      "description": "",
      "seasonWeights": {
        "spring": 1,
        "summer": 1,
        "autumn": 1,
        "winter": 1
      },
      "slotWeights": {
        "0": 1,
        "1": 1,
        "2": 1,
        "3": 1,
        "4": 1
      }
    },
    {
      "id": "faculty-match",
      "name": "学部对抗赛",
      "category": "campus",
      "enabled": true,
      "trigger": "random",
      "month": 1,
      "day": 1,
      "duration": 1,
      "week": 1,
      "weekday": 1,
      "semesterParity": "any",
      "locationId": "field",
      "slots": [
        1,
        2
      ],
      "timeCost": 1,
      "spCost": 5,
      "probability": 0.2,
      "weight": 1,
      "seasons": [],
      "conditions": {
        "mode": "all",
        "rules": []
      },
      "frequency": "day",
      "suspendClasses": false,
      "suspendedDepartments": [],
      "script": "",
      "outcomeOptions": [],
      "effects": {
        "growth": {
          "perception": 0.2
        },
        "affection": 0,
        "npcId": "",
        "allMet": false,
        "reputation": {},
        "items": {},
        "gold": 0,
        "flags": []
      },
      "description": "",
      "seasonWeights": {
        "spring": 1,
        "summer": 1,
        "autumn": 1,
        "winter": 1
      },
      "slotWeights": {
        "0": 1,
        "1": 1,
        "2": 1,
        "3": 1,
        "4": 1
      }
    },
    {
      "id": "tower-open",
      "name": "星望塔开放夜",
      "category": "campus",
      "enabled": true,
      "trigger": "random",
      "month": 1,
      "day": 1,
      "duration": 1,
      "week": 1,
      "weekday": 1,
      "semesterParity": "any",
      "locationId": "stellae-special-tower",
      "slots": [
        4
      ],
      "timeCost": 1,
      "spCost": 5,
      "probability": 0.2,
      "weight": 1,
      "seasons": [],
      "conditions": {
        "mode": "all",
        "rules": []
      },
      "frequency": "day",
      "suspendClasses": false,
      "suspendedDepartments": [],
      "script": "",
      "outcomeOptions": [],
      "effects": {
        "growth": {
          "perception": 0.2
        },
        "affection": 0,
        "npcId": "",
        "allMet": false,
        "reputation": {},
        "items": {},
        "gold": 0,
        "flags": []
      },
      "description": "",
      "seasonWeights": {
        "spring": 1,
        "summer": 1,
        "autumn": 1,
        "winter": 1
      },
      "slotWeights": {
        "0": 1,
        "1": 1,
        "2": 1,
        "3": 1,
        "4": 1
      }
    }
  ],
  "raceAttitudes": []
}; })(window.MGP);
