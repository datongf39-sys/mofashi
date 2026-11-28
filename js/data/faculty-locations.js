/* 统一地点注册表：公共区域 + 八学部地点 + 教学楼教室 */
(function (MGP) {
  'use strict';

  const KIND_LABELS = {
    public: '公共区域',
    teaching: '教学楼',
    dorm: '宿舍楼',
    canteen: '食堂',
    library: '图书馆',
    special: '特色空间',
    classroom: '教室'
  };

  const groups = (MGP.data.facultyGroups || []).map(function (group) {
    group.scope = 'faculty';
    group.locations = group.locations.map(function (loc) {
      loc.scope = 'faculty';
      loc.facultyId = group.id;
      loc.facultyName = group.name;
      loc.facultyEn = group.en;
      loc.facultyIcon = group.icon;
      loc.color = group.color;
      loc.kindLabel = KIND_LABELS[loc.kind] || '学部地点';
      loc.path = [group.name, loc.name];

      if (Array.isArray(loc.rooms)) {
        loc.rooms = loc.rooms.map(function (room, index) {
          room.scope = 'faculty';
          room.kind = 'classroom';
          room.kindLabel = KIND_LABELS.classroom;
          room.facultyId = group.id;
          room.facultyName = group.name;
          room.facultyEn = group.en;
          room.facultyIcon = group.icon;
          room.color = group.color;
          room.parentId = loc.id;
          room.parentName = loc.name;
          room.roomIndex = index + 1;
          room.path = [group.name, loc.name, room.name];
          return room;
        });
      }

      return loc;
    });
    return group;
  });

  const publicList = MGP.data.areas.list.map(function (area) {
    const item = Object.assign({}, area);
    item.scope = 'public';
    item.kind = 'public';
    item.kindLabel = KIND_LABELS.public;
    item.facultyId = null;
    item.color = null;
    item.path = ['公共区域', area.name];
    return item;
  });

  const facultyList = [];
  const classroomList = [];

  groups.forEach(function (group) {
    group.locations.forEach(function (loc) {
      facultyList.push(loc);
      if (loc.rooms) {
        loc.rooms.forEach(function (room) { classroomList.push(room); });
      }
    });
  });

  const allList = publicList.concat(facultyList, classroomList);
  const byId = {};
  allList.forEach(function (place) { byId[place.id] = place; });

  MGP.data.scenes = MGP.data.scenes || {};
  groups.forEach(function (group) {
    MGP.data.scenes['faculty-' + group.id] = { name: group.name + ' · 学部', en: group.en };
    MGP.data.scenes['classroom-' + group.id] = { name: group.name + ' · 教室', en: 'Classroom' };
  });
  MGP.data.scenes.dorm = { name: '学部宿舍', en: 'Dormitory' };
  MGP.data.scenes.canteen = { name: '学部食堂', en: 'Refectory' };

  groups.forEach(function (group) {
    group.locations.forEach(function (loc) {
      if (['library', 'special', 'dorm', 'canteen'].indexOf(loc.kind) >= 0) {
        MGP.data.scenes[loc.scene] = { name: loc.name, en: loc.en };
      }
    });
  });

  MGP.data.places = {
    list: allList,
    publicList: publicList,
    facultyGroups: groups,
    facultyList: facultyList,
    classroomList: classroomList,

    get: function (id) {
      return byId[id] || null;
    },

    facultyOf: function (id) {
      const place = byId[id];
      if (!place || !place.facultyId) return null;
      return groups.filter(function (g) { return g.id === place.facultyId; })[0] || null;
    },

    groupOf: function (id) {
      return MGP.data.places.facultyOf(id);
    },

    roomsOf: function (id) {
      const place = byId[id];
      if (!place) return [];
      if (place.rooms) return place.rooms;
      if (place.parentId) {
        const parent = byId[place.parentId];
        return parent && parent.rooms ? parent.rooms : [];
      }
      return [];
    },

    parentOf: function (id) {
      const place = byId[id];
      return place && place.parentId ? byId[place.parentId] : null;
    },

    kindLabel: function (kind) {
      return KIND_LABELS[kind] || '地点';
    },

    counts: {
      public: publicList.length,
      faculty: facultyList.length,
      classrooms: classroomList.length
    }
  };
})(window.MGP);
