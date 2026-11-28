/* 视觉小说脚本引擎：顺序、分支、跳转 */
(function (MGP) {
  'use strict';

  function VNEngine(script) {
    this.script = script || {};
    this.nodes = this.script.nodes || [];
    this.index = 0;
    this.history = [];
    this.byId = {};
    const self = this;
    this.nodes.forEach(function (node, i) {
      if (node.id) self.byId[node.id] = i;
    });
  }

  VNEngine.prototype.current = function () {
    return this.nodes[this.index] || null;
  };

  VNEngine.prototype.next = function () {
    const node = this.current();
    if (node && node.next) return this.jump(node.next);
    this.index += 1;
    return this.current();
  };

  VNEngine.prototype.jump = function (id) {
    if (this.byId[id] == null) {
      this.index = this.nodes.length;
      return null;
    }
    this.index = this.byId[id];
    return this.current();
  };

  VNEngine.prototype.select = function (option) {
    if(option&&option.effects&&MGP.social){MGP.social.effects(option.effects,{npcId:MGP.campus.ensure().selectedNpc});MGP.campus.changed();}
    if (option && option.id && MGP.game) {
      const selected = MGP.game.state.selectedOptions || (MGP.game.state.selectedOptions = []);
      if (selected.indexOf(option.id) < 0) selected.push(option.id);
      MGP.game.save();
    }
    if (option && option.goto) {
      this.index = this.byId[option.goto] != null ? this.byId[option.goto] : this.nodes.length;
    } else {
      this.index += 1;
    }
    return this.current();
  };

  VNEngine.prototype.isDone = function () {
    return this.index >= this.nodes.length;
  };

  VNEngine.prototype.pushHistory = function (speaker, text) {
    this.history.push({ speaker: speaker, text: text });
  };

  MGP.VNEngine = VNEngine;
  // Declarative data conditions; no executable expressions in editor data.
  VNEngine.optionAvailable = function (option) {
    const conditions = option.conditions;
    if (!conditions || !conditions.rules || !conditions.rules.length) return true;
    if(MGP.social)return MGP.social.check(conditions,{npcId:MGP.campus.ensure().selectedNpc});
    const state = MGP.game.state;
    const results = conditions.rules.map(function (rule) {
      let actual;
      if (rule.field === 'selected') actual = state.selectedOptions || [];
      else if (rule.field === 'openingDone') actual = String(!!state.openingDone);
      else if (rule.field === 'day' || rule.field === 'slot') actual = MGP.campus.ensure().clock[rule.field];
      else if (Object.hasOwn(MGP.campus ? MGP.campus.ensure().attributes : {},rule.field)) actual = MGP.campus.ensure().attributes[rule.field];
      else actual = state.player[rule.field];
      const expected = String(rule.value);
      if (rule.op === 'gte' || rule.op === 'lte') {
        if (actual == null || actual === '' || !Number.isFinite(Number(actual)) || !Number.isFinite(Number(expected))) return false;
        return rule.op === 'gte' ? Number(actual) >= Number(expected) : Number(actual) <= Number(expected);
      }
      const equal = Array.isArray(actual) ? actual.indexOf(expected) >= 0 : String(actual == null ? '' : actual) === expected;
      if (rule.op === 'ne') return !equal;
      if (rule.op === 'contains') return Array.isArray(actual) ? equal : String(actual || '').indexOf(expected) >= 0;
      return rule.op === 'eq' && equal;
    });
    return conditions.mode === 'any' ? results.some(Boolean) : results.every(Boolean);
  };
})(window.MGP);
