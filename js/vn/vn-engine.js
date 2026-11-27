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
})(window.MGP);
