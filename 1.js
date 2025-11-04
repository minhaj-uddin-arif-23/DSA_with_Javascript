let a = 10;
function outer() {
  let b = 20;
  function middle() {
    let c = 30;
    function inner() {
      let d = 40;
      console.log(a, b, c, d);
    }
    inner();
  }
  middle();
}
outer();

console.log(first);
