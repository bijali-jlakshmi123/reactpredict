export const addDays = (date, days) => {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
};

export const predictCycle = (lastPeriod, cycleLength) => {
  const lastDate = new Date(lastPeriod);
  const nextPeriod = addDays(lastDate, cycleLength);
  const ovulation = addDays(nextPeriod, -14);

  return {
    nextPeriod,
    ovulation,
    fertileStart: addDays(ovulation, -4),
    fertileEnd: addDays(ovulation, 4),
  };
};
