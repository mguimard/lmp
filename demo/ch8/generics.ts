class Boite<Truc> {
  t: Truc;
  constructor(t: Truc) {
    console.log(t);
    this.t = t;
  }
  getData(): Truc {
    return this.t;
  }
}

class Pizza {}
class Kebab {}

const b1 = new Boite<Pizza>(new Pizza());
const p = b1.getData();
