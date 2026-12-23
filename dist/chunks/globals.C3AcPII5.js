import { g as globalApis } from './constants.-juJ8b_4.js';
import { i as index } from './index.Bm5db0MZ.js';
import './run.PRKEnVve.js';
import './index.M2dsQ_UQ.js';
import './tinyrainbow.Ht9iggcq.js';
import './display.pkpxlVcY.js';
import './pathe.M-eThtNZ.Cyw_GpJq.js';
import './source-map.Cl3w9DJx.js';
import '../task-utils.js';
import './utils.DYj33du9.js';
import './spy.oxxz24NZ.js';
import 'chai';
import './plugins.Cigb0uSy.js';
import './offset.Dy-5Fdfn.js';
import './rpc.CvrmQyM9.js';
import 'vite/module-runner';
import './index.Chj8NDwU.js';
import 'tinybench';
import 'expect-type';

function registerApiGlobally() {
	globalApis.forEach((api) => {
		// @ts-expect-error I know what I am doing :P
		globalThis[api] = index[api];
	});
}

export { registerApiGlobally };
