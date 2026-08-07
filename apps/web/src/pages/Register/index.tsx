import {startTransition, useActionState, useEffect} from "react";
import {Button, Flex, Heading, Input, Image, Span} from "@chakra-ui/react";

import styles from './styles.module.css';
import {getValuesFromFormData, RegisterFormDataSchema} from "@utils/getValuesFromFormData.ts";
import {Link, useNavigate} from "react-router";
import {register} from "@/api/auth.ts";
import type {IRegisterForm} from "@pages/Register/types.ts";
import {toaster} from "@components/ui/toaster.tsx";

const initialState = {
    data: null,
    error: null,
};

const request = async (_, values: IRegisterForm) => {
    return await register(values);
}

export default function Register(){
    const navigate = useNavigate();
    const [state, action, isPending] = useActionState(request, initialState);

    const formAction = (formData: FormData) => {
        const values = getValuesFromFormData<IRegisterForm>(formData, RegisterFormDataSchema);

        startTransition(() => {
            action({
                ...values,
            });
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
            <Heading size="3xl">Sign up</Heading>
            <form action={formAction} className={styles.form}>
                <Flex w='50%' justifyContent="center">
                    <Flex w="100%" direction="column" gap={4}>
                        <Flex w="100%" direction="column" gap={4}>
                            <Input type="text" placeholder="First name" name="firstName" />
                            <Input type="text" placeholder="Last name" name="lastName" />
                            <Input type="email" placeholder="Email" name="email" />
                            <Input type="date" placeholder="Date of birthday" name="dateOfBirth" />
                            <Input type="password" placeholder="Password" name="password" />
                            <Input type="confirmPassword" placeholder="Confirm password" name="confirmPassword" />
                        </Flex>
                        <Span>Already have a account? <Link className={styles.link} to="/login">Sign in</Link></Span>
                        <Button
                            type="submit"
                            variant="subtle"
                            disabled={isPending}
                            loading={isPending}
                            loadingText="Signing up..."
                        >
                            Sign up
                        </Button>
                    </Flex>
                </Flex>
            </form>
        </div>
    )

}