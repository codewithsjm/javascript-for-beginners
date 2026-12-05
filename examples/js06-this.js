// A real "this" bug: a regular method loses its object when passed around.
const wallet = {
  owner: "Emma",
  show() {
    console.log(`Wallet of ${this.owner}`);
  },
};

wallet.show(); // Wallet of Emma

const loose = wallet.show;
loose(); // Wallet of undefined  <- "this" is no longer wallet

const fixed = wallet.show.bind(wallet);
fixed(); // Wallet of Emma
