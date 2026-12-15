window.ECO = {
  courses: {},
  order: [],
  refs: {},
  course(id, data) {
    this.courses[id] = data;
    this.order.push(id);
  },
  reference(id, data) {
    this.refs[id] = data;
  }
};
