import Point from "./../src/point";

test("point has correct toString", () => {
  const newPoint = new Point(1, 2);
  expect(newPoint.toString()).toBe("(1, 2)");
});

test("preceding works correctly", () => {
  const newPoint = new Point(1, 2);
  expect(newPoint.follows(new Point(1, 1))).toBeTruthy();
  expect(newPoint.follows(new Point(0, 1))).toBeTruthy();
  expect(newPoint.follows(new Point(0, 2))).toBeTruthy();
  expect(newPoint.follows(new Point(2, 1))).toBeFalsy();
  expect(newPoint.follows(new Point(2, 2))).toBeFalsy();
  expect(newPoint.follows(new Point(2, 3))).toBeFalsy();
  expect(newPoint.follows(new Point(1, 3))).toBeFalsy();
  expect(newPoint.follows(new Point(0, 3))).toBeFalsy();
});

test("has working getter for X", () => {
  const newPoint = new Point(1, 2);
  expect(newPoint.x).toBe(1);
});

test("has working getter for Y", () => {
  const newPoint = new Point(1, 2);
  expect(newPoint.y).toBe(2);
});
