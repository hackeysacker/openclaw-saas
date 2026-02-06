import { NextRequest, NextResponse } from "next/server";
import { SimulationEngine } from "@/lib/simulation-engine";
import { SimulationState } from "@/types";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { command, state } = body as {
      command: string;
      state: SimulationState;
    };

    if (!command || !state) {
      return NextResponse.json(
        { error: "Missing command or state" },
        { status: 400 }
      );
    }

    const engine = new SimulationEngine(state);
    const result = await engine.processCommand(command);

    return NextResponse.json({
      result,
      updatedState: engine.getState(),
    });
  } catch (error) {
    console.error("Simulation error:", error);
    return NextResponse.json(
      { error: "Simulation failed" },
      { status: 500 }
    );
  }
}
