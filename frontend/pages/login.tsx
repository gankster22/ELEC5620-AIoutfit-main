import Head from "next/head";
import Link from "next/link";
import {useState} from "react";
import {Modal, Form, Button, Input, Checkbox, message} from "antd";

export default function Login() {
  const [showAuth, setShowAuth] = useState(false);
  const [mode, setMode] = useState<"login"|"register">("login");
  const [loading,setLoading] = useState(false);
  const [msg, contextHolder] = message.useMessage();

  const openWith = (m: "login" | "register") =>{
    setMode(m);
    setShowAuth(true);
  };
  async function postJSON(path:string, body:any){
    const res = await fetch(mock, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body:JSON.stringify(body),
      });
    const text = await res.text().catch(() => ({}));
    const data = text ? JSON.parse(text): {};
    if (!res.ok) throw new Error(data?.error || data?.message || "Request failed");
    return data;
  }
  
  async function onSubmit(values:any){
    setLoading(true);
    try{
      if (mode ==="login"){
        await postJSON(mock,{
          username:values.email,
          password:values.password,
          remember:!!values.remember,
        });
        msg.success("Logged in");
        setShowAuth(false);
      }else{
        await postJSON(mock,{
          username:values.email,
          password:values.password,
        )};
      msg.success("Account created");
      // After successful registration, switch to login
      setMode("login");
    }catch(e:any){
      msg.error(e?.message || (mode === "login" ? "Login failed": "Sign up failed"));
      }finally{
      setLoading(false);
      }
  }
  return (
    <>
      <Head>
        <title>Login - AIOutfit</title>
        <meta name="description" content="Login to AIOutfit" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      {contextHolder}
      
      <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">AIOutfit</h1>
            <h2 className="text-2xl font-semibold text-gray-700">
              Sign in to your account
            </h2>
          </div>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
            <div className="flex gap-3">
              <button
                type = "button"
                onClick = {() => openWith("login")}
                className="flex-1 inline-flex justify-center py-2 px-4 rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                log in 
              </button>
              <button
                type = "button"
                onClick = {() => openWith("register")}
                className="flex-1 inline-flex justify-center py-2 px-4 rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                Register
              </button>
             </div>

              <div className="mt-6 text-center">
                <Link href="/" className="text-sm text-blue-600 hover:text-blue-500">
                  ← Back to home
                </Link>
              </div>
            </div>
          </div>
        </div>

        <Modal 
          open = {showAuth}
          onCancel ={() => setShowAuth(false)}
          footer = {null}
          title={mode === 'login' ? 'Log in' : 'Sign up'}
          destroyOnClose
          centered
      >
          <Form layout = "vertical" onFinish = {onSubmit}>
            <Form.Item 
              label = "Email"
              name = "email"
              rules = {[
                {required:true, message:"Please enter email"},
                {type:"email", message:"Invalid email"},
              ]}
              ><Input placeholder="Please enter your email" disabled={loading} />
            </Form.Item>
            <Form.Item 
              label = "Password"
              name = "password"
              rules = {[
                {required:true, message:"Please enter password"},
                {min: 8, message:"At least 8 characters"},
              ]}
              ><Input 
                 placeholder= {mode === "login" ? "••••••••": "At least 8 characters"}
                 disabled={loading} />
            </Form.Item>

            {mode === "login" && (
        <Form.Item name = "remember" valuePropName="checked" className="!mb-2">
          <Checkbox disabled={loading}>Remember me</Checkbox>
          <Form.Item/>
          )}
          <Button type="primary" htmlType="submit" block loading={loading}>
            {mode === "login" ? "Sign in": "Create account"}
            <Button/>
          
          </Form>
        </Modal>

        <div className="mt-3 text-sm">
          {mode === 'login' ? (
            <>
              No account?{' '}
              <button
                type="button"
                className="text-blue-600"
                onClick={() => setMode('register')}
              >
                Register
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button
                type="button"
                className="text-blue-600"
                onClick={() => setMode('login')}
              >
                Log in
              </button>
            </>
          )}
        </div>
    </>
  );
}
