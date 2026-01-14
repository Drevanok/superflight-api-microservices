"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TimeoutInterceptor = void 0;
const operators_1 = require("rxjs/operators");
class TimeoutInterceptor {
    intercept(context, next) {
        return next.handle().pipe((0, operators_1.timeout)(120000));
    }
}
exports.TimeoutInterceptor = TimeoutInterceptor;
