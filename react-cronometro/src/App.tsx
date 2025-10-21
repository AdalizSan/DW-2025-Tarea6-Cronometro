import { useEffect, useReducer } from "react";
import "./App.css";

type State = {
  minutes: number;
  seconds: number;
  running: boolean;
  laps: string[];
  historial: string[];
};

type Action = {
  type: string;
};

const initialState: State = {
  minutes: 0,
  seconds: 0,
  running: false,
  laps: [],
  historial: [],
};

function reducer(state: State, action: Action): State {
  console.log("Acción:", action.type);
  switch (action.type) {
    case "START":
      return {
        ...state,
        running: true,
        historial: [...state.historial, "START"],
      };

    case "STOP":
      return {
        ...state,
        running: false,
        historial: [...state.historial, "STOP"],
      };

    case "TICK":
      if (!state.running) return state;

      let newMinutes = state.minutes;
      let newSeconds = state.seconds + 1;

      if (newSeconds === 60) {
        newMinutes += 1;
        newSeconds = 0;
      }
      return {
        ...state,
        minutes: newMinutes,
        seconds: newSeconds,
      };

    case "LAP":
      const time = `${state.minutes.toString().padStart(2, "0")}:${state.seconds
        .toString()
        .padStart(2, "0")}`;
      return {
        ...state,
        laps: [...state.laps, time],
        historial: [...state.historial, `LAP ${time}`],
      };

    default:
      return state;
  }
}
export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    dispatch({ type: "START" });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      dispatch({ type: "TICK" });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-purple-100 to-purple-300">
      <div className="bg-purple-500 rounded-2xl shadow-lg p-8 w-80 text-center border-4 border-purple-700">
        <h1 className="text-6xl font-mono text-white mb-6 tracking-widest">
          {state.minutes.toString().padStart(2, "0")}:
          {state.seconds.toString().padStart(2, "0")}
        </h1>

        <div className="flex justify-center gap-3 mb-4">
          {!state.running ? (
            <button
              onClick={() => dispatch({ type: "START" })}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg shadow-md"
            >
              ▶ Start
            </button>
          ) : (
            <button
              onClick={() => dispatch({ type: "STOP" })}
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg shadow-md"
            >
              ⏸ Stop
            </button>
          )}

          <button
            onClick={() => dispatch({ type: "LAP" })}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg shadow-md"
          >
            Lap
          </button>

        </div>

        <div className="bg-white rounded-lg p-3 h-28 overflow-y-auto shadow-inner mb-3">
          {state.laps.length === 0 ? (
            <p className="text-gray-500 italic"></p>
          ) : (
            state.laps.map((lap, index) => (
              <div
                key={index}
                className="flex justify-between border-b py-1 text-gray-700 font-semibold"
              >
                <span>Lap {index + 1}</span>
                <span>{lap}</span>
              </div>
            ))
          )}
        </div>
      </div>
  </div>
  );
}
