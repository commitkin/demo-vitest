import { w as workerInit } from '../chunks/init-threads.UqtMufv7.js';
import { s as setupVmWorker, r as runVmTests } from '../chunks/vm.B7FkDFDN.js';
import 'node:worker_threads';
import '../chunks/init.wWYRfivN.js';
import 'node:fs';
import 'node:module';
import 'node:url';
import 'vite/module-runner';
import '../chunks/index.BL4vQQmU.js';
import '../chunks/pathe.M-eThtNZ.Cyw_GpJq.js';
import '../chunks/modules.BJuCwlRJ.js';
import '../chunks/utils.DYj33du9.js';
import '../path.js';
import 'node:path';
import '../module-evaluator.js';
import 'node:vm';
import '../traces.js';
import '@vitest/mocker';
import '@vitest/mocker/redirect';
import 'node:console';
import '../chunks/source-map.Cl3w9DJx.js';
import '../chunks/index.M2dsQ_UQ.js';
import '../chunks/tinyrainbow.Ht9iggcq.js';
import '../chunks/rpc.CvrmQyM9.js';
import '../chunks/index.Chj8NDwU.js';
import '../chunks/inspector.CvyFGlXm.js';
import '../chunks/console.DoDz9OtE.js';
import 'node:stream';
import '../chunks/resolver.CcF6RvKc.js';
import '../chunks/setup-common.B4thxEYH.js';
import '../chunks/plugins.Cigb0uSy.js';

workerInit({
	runTests: runVmTests,
	setup: setupVmWorker
});
