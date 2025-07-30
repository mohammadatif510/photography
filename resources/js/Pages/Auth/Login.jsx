import { useForm } from '@inertiajs/react';
import '../../../css/login.css';

export default function Login() {

    const { data, setData, post, errors } = useForm({
        email: '',
        password: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('login'));

    }


    return (
        <div className="oru orx osc osi login-bg">
            <h1 className="login-heading-text">Login</h1>
            <div className="card bg-transparent login-card">
                <div className="card-body login-card-body">
                    <form onSubmit={submit}>
                        {/* email */}
                        <div className="form-group login-form-group">
                            <label className='login-label' htmlFor="email">Email</label>
                            <input type="email"
                                name="email"
                                value={data.email}
                                id="email"
                                className="form-control login-form-control"
                                onChange={e => setData('email', e.target.value)}
                            />
                            {errors.email && (
                                <div className="mt-1 text-sm error-msg login-error-msg">{errors.email}</div>
                            )}
                        </div>
                        {/* password */}
                        <div className="form-group login-form-group">
                            <label className='login-label' htmlFor="password">Password</label>
                            <input type="password"
                                name="password"
                                id="password"
                                className="form-control login-form-control"
                                onChange={e => setData('password', e.target.value)}
                            />
                            {errors.password && (
                                <div className="mt-1 text-sm error-msg login-error-msg">{errors.password}</div>
                            )}
                        </div>
                        <div className="mt-3">
                            <button type="submit" className="btn btn-primary login-btn-primary">Login</button>
                        </div>
                        <a className='login-a' href="/forgot-password">Forgot Password?</a>
                    </form>
                </div>
            </div>
        </div>
    );

}
