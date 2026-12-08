'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	detectNsfw: { path: "/rest/nsfw_detection", method: "POST" },
	compareImageSimilarity: { path: "/rest/image_similarity", method: "POST" },
};

/** 선정적 이미지 탐지 */
function detectNsfw(input, options) {
	return request(OPS.detectNsfw, input, options);
}

/** 이미지 유사도 비교 */
function compareImageSimilarity(input, options) {
	return request(OPS.compareImageSimilarity, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		detectNsfw: bind(detectNsfw),
		compareImageSimilarity: bind(compareImageSimilarity),
	};
}

module.exports = detectNsfw;
module.exports.default = detectNsfw;
Object.assign(module.exports, { detectNsfw, compareImageSimilarity, createClient, ApickError });
