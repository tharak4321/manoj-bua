"use client";
import React, { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectItem } from "@/components/ui/select";
import { motion } from "framer-motion";

const fmt = (n: number) => (Number.isFinite(n) ? n.toFixed(2) : "0.00");

export default function Page() {
  const [plotL, setPlotL] = useState<number | string>(30);
  const [plotW, setPlotW] = useState<number | string>(40);

  const [leftSetback, setLeftSetback] = useState<number | string>(2);
  const [rightSetback, setRightSetback] = useState<number | string>(2);
  const [rearSetback, setRearSetback] = useState<number | string>(2);
  const [frontHasSetback, setFrontHasSetback] = useState(false);
  const [frontSetback, setFrontSetback] = useState<number | string>(0);
  const [frontOrientation, setFrontOrientation] = useState<string>("length");

  const [stairL, setStairL] = useState<number | string>(6);
  const [stairW, setStairW] = useState<number | string>(7);

  const [parkingL, setParkingL] = useState<number | string>(15);
  const [parkingW, setParkingW] = useState<number | string>(20);

  const [balGround, setBalGround] = useState<number | string>(0);
  const [balFirst, setBalFirst] = useState<number | string>(6 * 5);
  const [balSecond, setBalSecond] = useState<number | string>(6 * 5);

  const [useGround, setUseGround] = useState(true);
  const [useFirst, setUseFirst] = useState(true);
  const [useSecond, setUseSecond] = useState(true);

  const eff = useMemo(() => {
    const L = parseFloat(String(plotL)) || 0;
    const W = parseFloat(String(plotW)) || 0;

    const sbL1 = frontOrientation === "length" && frontHasSetback ? parseFloat(String(frontSetback)) || 0 : 0;
    const sbL2 = parseFloat(String(rearSetback)) || 0;

    const sbW1 = parseFloat(String(leftSetback)) || 0;
    const sbW2 = parseFloat(String(rightSetback)) || 0;

    const effL = Math.max(L - (sbL1 + sbL2), 0);
    const effW = Math.max(W - (sbW1 + sbW2), 0);

    const baseArea = effL * effW;

    const parkingArea = (parseFloat(String(parkingL)) || 0) * (parseFloat(String(parkingW)) || 0);

    const balconies = {
      ground: parseFloat(String(balGround)) || 0,
      first: parseFloat(String(balFirst)) || 0,
      second: parseFloat(String(balSecond)) || 0,
    };

    const buaGround = Math.max(baseArea - parkingArea, 0) + balconies.ground;
    const buaFirst = baseArea + balconies.first;
    const buaSecond = baseArea + balconies.second;

    const total = (useGround ? buaGround : 0) + (useFirst ? buaFirst : 0) + (useSecond ? buaSecond : 0);

    const lines: string[] = [];
    lines.push(`Plot size: ${L} ft × ${W} ft = ${(L * W).toFixed(2)} sq ft.`);
    lines.push(
      `Setbacks applied → ${frontOrientation === "length" ? `Length side: ${sbL1} ft (front) + ${sbL2} ft (rear)` : `Length side: ${sbL2} ft (rear)`}; Width side: ${sbW1} ft (left) + ${sbW2} ft (right).`
    );
    lines.push(`Effective dimensions after setbacks = ${fmt(effL)} ft × ${fmt(effW)} ft.`);
    lines.push(`Base footprint area after setbacks = ${fmt(baseArea)} sq ft.`);
    lines.push(`Parking (ground) = ${parseFloat(String(parkingL)) || 0} ft × ${parseFloat(String(parkingW)) || 0} ft = ${fmt(parkingArea)} sq ft. Deducted from ground BUA.`);
    lines.push(`Balcony areas added per floor → Ground: ${fmt(balconies.ground)} sq ft, First: ${fmt(balconies.first)} sq ft, Second: ${fmt(balconies.second)} sq ft.`);
    if (useGround) lines.push(`BUA (Ground) = Base ${fmt(baseArea)} − Parking ${fmt(parkingArea)} + Balcony ${fmt(balconies.ground)} = ${fmt(buaGround)} sq ft.`);
    if (useFirst) lines.push(`BUA (First) = Base ${fmt(baseArea)} + Balcony ${fmt(balconies.first)} = ${fmt(buaFirst)} sq ft.`);
    if (useSecond) lines.push(`BUA (Second) = Base ${fmt(baseArea)} + Balcony ${fmt(balconies.second)} = ${fmt(buaSecond)} sq ft.`);
    lines.push(`Total BUA = ${[useGround ? fmt(buaGround) : null, useFirst ? fmt(buaFirst) : null, useSecond ? fmt(buaSecond) : null].filter(Boolean).join(" + ")} = ${fmt(total)} sq ft.`);

    return { effL, effW, baseArea, parkingArea, balconies, buaGround, buaFirst, buaSecond, total, explanation: lines.join("\n") };
  }, [plotL, plotW, leftSetback, rightSetback, rearSetback, frontHasSetback, frontSetback, frontOrientation, parkingL, parkingW, balGround, balFirst, balSecond, useGround, useFirst, useSecond]);

  return (
    <div className="min-h-screen w-full bg-gray-50 p-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="mx-auto max-w-5xl space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Manoj BUA Estimator</h1>
          <div className="text-sm text-gray-500">All units in feet / square feet</div>
        </div>

        <Card>
          <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <Label>Plot Length (ft)</Label>
              <Input type="number" value={plotL} onChange={(e) => setPlotL(e.target.value)} />
            </div>
            <div>
              <Label>Plot Width (ft)</Label>
              <Input type="number" value={plotW} onChange={(e) => setPlotW(e.target.value)} />
            </div>

            <div className="col-span-1 md:col-span-2 border-t pt-3">
              <div className="flex items-center gap-3">
                <Label className="mr-2">Front edge is along:</Label>
                <Select value={frontOrientation} onChange={(v: string) => setFrontOrientation(v)}>
                  <SelectItem value="length">Length side</SelectItem>
                  <SelectItem value="width">Width side</SelectItem>
                </Select>
                <div className="flex items-center gap-2 ml-4">
                  <Switch checked={frontHasSetback} onChange={(v) => setFrontHasSetback(v)} />
                  <span className="text-sm">Front has setback?</span>
                </div>
                {frontHasSetback && (
                  <div className="ml-4 w-40">
                    <Label>Front Setback (ft)</Label>
                    <Input type="number" value={frontSetback} onChange={(e) => setFrontSetback(e.target.value)} />
                  </div>
                )}
              </div>

              <div className="mt-3 grid grid-cols-2 gap-4 md:grid-cols-4">
                <div>
                  <Label>Left Setback (ft)</Label>
                  <Input type="number" value={leftSetback} onChange={(e) => setLeftSetback(e.target.value)} />
                </div>
                <div>
                  <Label>Right Setback (ft)</Label>
                  <Input type="number" value={rightSetback} onChange={(e) => setRightSetback(e.target.value)} />
                </div>
                <div>
                  <Label>Rear Setback (ft)</Label>
                  <Input type="number" value={rearSetback} onChange={(e) => setRearSetback(e.target.value)} />
                </div>
              </div>
            </div>

            <div className="col-span-1 md:col-span-2 border-t pt-3 grid grid-cols-2 gap-4 md:grid-cols-4">
              <div>
                <Label>Staircase L (ft)</Label>
                <Input type="number" value={stairL} onChange={(e) => setStairL(e.target.value)} />
              </div>
              <div>
                <Label>Staircase W (ft)</Label>
                <Input type="number" value={stairW} onChange={(e) => setStairW(e.target.value)} />
              </div>
              <div>
                <Label>Parking L (ft)</Label>
                <Input type="number" value={parkingL} onChange={(e) => setParkingL(e.target.value)} />
              </div>
              <div>
                <Label>Parking W (ft)</Label>
                <Input type="number" value={parkingW} onChange={(e) => setParkingW(e.target.value)} />
              </div>
            </div>

            <div className="col-span-1 md:col-span-2 border-t pt-3 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div>
                <Label>Balcony (Ground) – sq ft</Label>
                <Input type="number" value={balGround} onChange={(e) => setBalGround(e.target.value)} />
              </div>
              <div>
                <Label>Balcony (First) – sq ft</Label>
                <Input type="number" value={balFirst} onChange={(e) => setBalFirst(e.target.value)} />
              </div>
              <div>
                <Label>Balcony (Second) – sq ft</Label>
                <Input type="number" value={balSecond} onChange={(e) => setBalSecond(e.target.value)} />
              </div>
            </div>

            <div className="col-span-1 md:col-span-2 border-t pt-3 grid grid-cols-3 gap-4">
              <div className="flex items-center gap-2">
                <Switch checked={useGround} onChange={(v) => setUseGround(v)} />
                <span>Include Ground</span>
              </div>
              <div className="flex items-center gap-2">
                <Switch checked={useFirst} onChange={(v) => setUseFirst(v)} />
                <span>Include First</span>
              </div>
              <div className="flex items-center gap-2">
                <Switch checked={useSecond} onChange={(v) => setUseSecond(v)} />
                <span>Include Second</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card>
            <CardContent className="space-y-2">
              <h2 className="text-lg font-medium">Results</h2>
              <div className="text-sm text-gray-600">Effective size after setbacks: <b>{fmt(eff.effL)}</b> ft × <b>{fmt(eff.effW)}</b> ft</div>
              <div className="text-sm text-gray-600">Base footprint area: <b>{fmt(eff.baseArea)}</b> sq ft</div>
              <div className="text-sm text-gray-600">Parking area (ground only): <b>{fmt(eff.parkingArea)}</b> sq ft</div>
              <div className="grid grid-cols-1 gap-2">
                {useGround && (
                  <div className="rounded-xl bg-white p-3 shadow border">
                    <div className="font-semibold">BUA – Ground</div>
                    <div className="text-sm">{`= Base ${fmt(eff.baseArea)} − Parking ${fmt(eff.parkingArea)} + Balcony ${fmt(eff.balconies.ground)} = `}<b>{fmt(eff.buaGround)}</b> sq ft</div>
                  </div>
                )}
                {useFirst && (
                  <div className="rounded-xl bg-white p-3 shadow border">
                    <div className="font-semibold">BUA – First</div>
                    <div className="text-sm">{`= Base ${fmt(eff.baseArea)} + Balcony ${fmt(eff.balconies.first)} = `}<b>{fmt(eff.buaFirst)}</b> sq ft</div>
                  </div>
                )}
                {useSecond && (
                  <div className="rounded-xl bg-white p-3 shadow border">
                    <div className="font-semibold">BUA – Second</div>
                    <div className="text-sm">{`= Base ${fmt(eff.baseArea)} + Balcony ${fmt(eff.balconies.second)} = `}<b>{fmt(eff.buaSecond)}</b> sq ft</div>
                  </div>
                )}
              </div>
              <div className="text-base mt-2">Total BUA: <b>{fmt(eff.total)}</b> sq ft</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <h2 className="text-lg font-medium mb-2">Detailed Explanation</h2>
              <pre className="whitespace-pre-wrap rounded-xl bg-white p-3 text-sm leading-6 border shadow max-h-[480px] overflow-auto">{eff.explanation}</pre>
              <div className="text-xs text-gray-500 mt-2">Tip: Enter dimensions like "6*5" to multiply automatically for balcony fields if you prefer to input area directly.</div>
            </CardContent>
          </Card>
        </div>

        <div className="text-xs text-gray-500">Assumptions: BUA includes staircases; parking is an open void only on the ground and is deducted there; balconies are counted fully.</div>
      </motion.div>
    </div>
  );
}
