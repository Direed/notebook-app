import {startTransition, useActionState, useEffect} from "react";
import {getValuesFromFormData, LoginFormDataSchema} from "@utils/getValuesFromFormData.ts";
import styles from "@pages/Register/styles.module.css";
import {Button, Flex, Heading, Image, Input, Span} from "@chakra-ui/react";
import {Link, useNavigate} from "react-router";
import {login} from "@/api/auth.ts";
import type {ILoginForm, ILoginResponse} from "@pages/Login/types.ts";
import {toaster} from "@components/ui/toaster.tsx";

const request = async (_, values: ILoginForm): Promise<ILoginResponse>  => {
    return await login(values);
}

const initialState = {
    data: null,
    error: null,
};

export default function Login(){
    const navigate = useNavigate();
    const [state, action, isPending] = useActionState(request, initialState);

    const formAction = (formData: FormData) => {
        const values = getValuesFromFormData<ILoginForm>(formData, LoginFormDataSchema);

        startTransition(() => {
            action(values);
        })
    }

    useEffect(() => {
        if(state?.data) {
            navigate('/homepage')
        }
        if(state?.error) {
            toaster.create({
                title: state.error,
                type: 'error',
            })
            state.error = null;
        }
    }, [state.data, state.error])

    return (
        <div className={styles.layout}>
            <Image src='/notebook_logo.webp' width="50%" />
            <Heading size="3xl">Sign in</Heading>
            <form action={formAction} className={styles.form}>
                <Flex w='50%' justifyContent="center">
                    <Flex w="100%" direction="column" gap={4}>
                        <Flex w="100%" direction="column" gap={4}>
                            <Input type="email" placeholder="Email" name="email" />
                            <Input type="password" placeholder="Password" name="password" />
                        </Flex>
                        <Span>Still not having a account? <Link className={styles.link} to="/">Sign up</Link></Span>
                        <Button
                            type="submit"
                            variant="subtle"
                            disabled={isPending}
                            loading={isPending}
                            loadingText="Signing in..."
                        >
                            Sign in
                        </Button>
                    </Flex>
                </Flex>
            </form>
        </div>
    )
}