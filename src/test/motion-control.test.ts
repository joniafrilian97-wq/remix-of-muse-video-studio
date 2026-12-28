import { describe, expect, it } from "vitest";
import { MOTION_CONTROL, motionCost, pickSingle, videoLengthOk } from "@/lib/studio";
import { LANGS } from "@/lib/i18n";

describe("Motion Control", () => {
  it("offers the four Kling models, spelled Standard", () => {
    expect(MOTION_CONTROL.models.map((m) => m.name)).toEqual(["Kling 2.6 Standard", "Kling 2.6 Pro", "Kling 3 Standard", "Kling 3 Pro"]);
  });
  it("costs 200/300 for Kling 2.6 and 250/350 for Kling 3", () => {
    expect(motionCost("kling-2.6-standard")).toBe(200);
    expect(motionCost("kling-2.6-pro")).toBe(300);
    expect(motionCost("kling-3-standard")).toBe(250);
    expect(motionCost("kling-3-pro")).toBe(350);
  });
  it("accepts a reference video up to 30.00 seconds and no longer", () => {
    expect(videoLengthOk(30, MOTION_CONTROL.maxVideoSeconds)).toBe(true);
    expect(videoLengthOk(30.01, MOTION_CONTROL.maxVideoSeconds)).toBe(false);
  });
  it("takes one reference image and prompts up to 10,000 characters", () => {
    expect(MOTION_CONTROL.maxImages).toBe(1);
    expect(MOTION_CONTROL.maxPromptChars).toBe(10000);
  });
  it("keeps a single file per slot: a new one replaces the old one", () => {
    const a = { id: "a" }, b = { id: "b" };
    expect(pickSingle([a, b], "a")).toBe(b);
    expect(pickSingle([], "a")).toBeNull();
    expect(pickSingle([a], "a")).toBeUndefined();
  });
  it("describes every model in every language", () => {
    for (const m of MOTION_CONTROL.models) for (const l of LANGS) expect(m.description[l].trim()).not.toBe("");
  });
});
