import { describe, expect, test } from "bun:test";
import { parseDuration } from "../src/parseDuration.ts";

describe("parseDuration", () => {
  test("milliseconds", () => expect(parseDuration("1000ms")).toBe(1000));
  test("seconds", () => expect(parseDuration("5s")).toBe(5000));
  test("minutes", () => expect(parseDuration("2m")).toBe(120000));
  test("hours", () => expect(parseDuration("1h")).toBe(3600000));
  test("days", () => expect(parseDuration("1d")).toBe(86400000));
  test("combined h+m", () => expect(parseDuration("1h30m")).toBe(5400000));
  test("combined d+h+m+s", () => expect(parseDuration("1d2h3m4s")).toBe(93784000));
  test("leading/trailing whitespace", () => expect(parseDuration("  1h30m  ")).toBe(5400000));
  test("decimal hours", () => expect(parseDuration("1.5h")).toBe(5400000));
  test("decimal seconds", () => expect(parseDuration("0.5s")).toBe(500));
  test("zero", () => expect(parseDuration("0s")).toBe(0));
  test("throws on empty", () => expect(() => parseDuration("")).toThrow());
  test("throws on whitespace only", () => expect(() => parseDuration("   ")).toThrow());
  test("throws on missing unit", () => expect(() => parseDuration("100")).toThrow());
  test("throws on unknown unit", () => expect(() => parseDuration("5x")).toThrow());
  test("throws on garbage", () => expect(() => parseDuration("abc")).toThrow());
});
