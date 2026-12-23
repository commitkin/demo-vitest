import { W as WorkerGlobalState, d as WorkerSetupContext, e as BirpcOptions } from './chunks/worker.d.BH065pCk.js';
import { T as Traces, a as RuntimeRPC } from './chunks/rpc.d.C46Pt9iJ.js';
import { A as Awaitable } from './chunks/config.d.DCpelFKU.js';
import { ModuleRunner } from 'vite/module-runner';
import './chunks/environment.d.DacKIG5u.js';
import 'vitest/optional-runtime-types.js';
import 'tinybench';

/** @experimental */
declare function setupBaseEnvironment(context: WorkerSetupContext): Promise<() => Promise<void>>;
/** @experimental */
declare function runBaseTests(method: "run" | "collect", state: WorkerGlobalState, traces: Traces): Promise<void>;

type WorkerRpcOptions = Pick<BirpcOptions<RuntimeRPC>, "on" | "off" | "post" | "serialize" | "deserialize">;
interface VitestWorker extends WorkerRpcOptions {
	runTests: (state: WorkerGlobalState, traces: Traces) => Awaitable<unknown>;
	collectTests: (state: WorkerGlobalState, traces: Traces) => Awaitable<unknown>;
	onModuleRunner?: (moduleRunner: ModuleRunner) => Awaitable<unknown>;
	setup?: (context: WorkerSetupContext) => void | Promise<() => Promise<unknown>>;
}

interface Options extends VitestWorker {
	teardown?: () => void;
}
/** @experimental */
declare function init(worker: Options): void;

export { init, runBaseTests, setupBaseEnvironment as setupEnvironment };
