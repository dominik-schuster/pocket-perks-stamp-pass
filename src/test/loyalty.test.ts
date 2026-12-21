import { describe, expect, it } from "vitest";
import {
  addStamp,
  redeemReward,
  initialData,
  invitationStatus,
  canInviteStaff,
  canCreatePromotion,
} from "@/lib/demo-store";
describe("Loyalty rules", () => {
  it("adds one stamp and one customer visit", () => {
    const next = addStamp(initialData);
    expect(next.stamps).toBe(6);
    expect(next.visits).toBe(13);
  });
  it("caps stamps at the business reward threshold", () => {
    const next = addStamp({ ...initialData, stamps: 8 });
    expect(next.stamps).toBe(8);
    expect(next.visits).toBe(12);
  });
  it("does not redeem a reward before its stamp threshold", () => {
    expect(redeemReward(initialData).stamps).toBe(5);
    expect(redeemReward(initialData).rewards).toBe(0);
  });
  it("resets stamps and counts the reward when threshold is reached", () => {
    const next = redeemReward({ ...initialData, stamps: 8 });
    expect(next.stamps).toBe(0);
    expect(next.rewards).toBe(1);
  });
  it("uses the business-defined stamp threshold", () => {
    const data = {
      ...initialData,
      stamps: 3,
      promotions: [{ id: "x", name: "Offer", target: 4, reward: "Discount" }],
    };
    expect(redeemReward(addStamp(data)).rewards).toBe(1);
  });
});
describe("Staff invitations and allowances", () => {
  const invite = { id: "x", name: "Demo", role: "Barista", expiresAt: 2000, used: false };
  it("expires an unused invitation at its deadline", () => {
    expect(invitationStatus(invite, 2000)).toBe("expired");
    expect(invitationStatus(invite, 1999)).toBe("active");
  });
  it("prevents reuse of an activated invitation", () => {
    expect(invitationStatus({ ...invite, used: true }, 1000)).toBe("used");
  });
  it("limits staff to slots assigned by Retentio", () => {
    const data = { ...initialData, businesses: [{ ...initialData.businesses[0]!, employees: 1 }] };
    expect(canInviteStaff(data, 1000)).toBe(false);
    expect(canInviteStaff({ ...data, staff: [] }, 1000)).toBe(true);
  });
  it("does not consume a slot for an expired pending invite", () => {
    const data = {
      ...initialData,
      businesses: [{ ...initialData.businesses[0]!, employees: 1 }],
      staff: [invite],
    };
    expect(canInviteStaff(data, 2000)).toBe(true);
  });
  it("limits promotions to the allowance assigned by Retentio", () => {
    const data = { ...initialData, businesses: [{ ...initialData.businesses[0]!, promotions: 1 }] };
    expect(canCreatePromotion(data)).toBe(false);
    expect(canCreatePromotion({ ...data, promotions: [] })).toBe(true);
  });
});
