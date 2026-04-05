import { CallHandler, ExecutionContext, NestInterceptor } from "@nestjs/common";
import { Observable, tap } from "rxjs";

export class LOggerInterceptor implements NestInterceptor{
    intercept(context: ExecutionContext, next: CallHandler<any>) {
        console.log('BEFORE: this is coming from interceptor');
        return next.handle().pipe(tap(()=>console.log(`AFTER: ... ${Date.now()}ms`)));
    }
}