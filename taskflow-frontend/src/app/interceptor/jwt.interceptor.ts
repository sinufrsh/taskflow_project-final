import { HttpInterceptorFn } from '@angular/common/http';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {

    // DO NOT attach token for login/register
    if (req.url.includes('/api/auth')) {
        return next(req);
    }

    const token = localStorage.getItem("token");

    if (token) {
        const cloned = req.clone({
            setHeaders: {
                Authorization: `Bearer ${token}`
            }
        });
        return next(cloned);
    }

    return next(req);
};