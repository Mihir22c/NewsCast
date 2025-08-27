// src/core/utils/date.ts
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import tz from "dayjs/plugin/timezone";
dayjs.extend(utc); dayjs.extend(tz);

export const todayDE = () => dayjs().tz("Europe/Berlin").format("YYYY-MM-DD");
export const daysAgoDE = (n: number) => dayjs().tz("Europe/Berlin").subtract(n, "day").format("YYYY-MM-DD");
