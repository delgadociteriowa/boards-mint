import LoginForm from '@/components/user/LoginForm';

const Login = () => {
  return (
    <section className='login-section'>
      <div className='login-flex'>
        <div className='login-text'>
          <h2>♞BOARDS</h2>
          <div className='login-text-line'></div>
          <p>
            Welcome to Boards, a platform designed to make classic board games
            accessible to everyone.
          </p>
          <p className='mt-3'>
            Sign up to play online, save your games and continue playing
            whenever you want.
          </p>
        </div>
        <LoginForm />
      </div>
    </section>
  );
};

export default Login;
