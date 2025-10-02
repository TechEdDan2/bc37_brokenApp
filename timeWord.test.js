const timeWord = require('./timeWord');

describe('#timeword', () => {
  test('it is a function', () => {
    expect(typeof timeWord).toBe('function');
  });

  test('it returns a string', () => {
    expect(typeof timeWord("10:12")).toBe('string');
  });

  test('it checks the edge case for noon', () => {
    expect(timeWord("12:00")).toEqual('noon');
  });

  test('it checks the edge case for midnight', () => {
    expect(timeWord("00:00")).toEqual('midnight');
  });

  test('it checks 00:12 to equal twelve twelve PM', () => {
    expect(timeWord("12:12")).toEqual('twelve twelve PM');
  });

  test('it checks 01:00 to equal one oclock', () => {
    expect(timeWord("01:00")).toEqual("one o'clock AM");
  });

  test('it checks 01:00 to equal one oclock', () => {
    expect(timeWord("13:00")).toEqual("one o'clock PM");
  });

  test('it checks 23:23 to equal eleven twenty three PM', () => {
    expect(timeWord("23:23")).toEqual("eleven twenty three PM");
  });

  test('it checks 06:01 to equal six oh one AM', () => {
    expect(timeWord("06:01")).toEqual("six oh one AM");
  });
});
