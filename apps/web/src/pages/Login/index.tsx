import {startTransition, useActionState} from "react";
import {getValuesFromFormData} from "@utils/getValuesFromFormData.ts";
import styles from "@pages/Register/styles.module.css";
import {Button, Flex, Heading, Image, Input, Span} from "@chakra-ui/react";
import {Link, useNavigate} from "react-router";
import {login} from "@/api/auth.ts";

const request = async (_, values) => {
    await login(values);
}

const initialState = {
    email: '',
    password: '',
};

export default function Login(){
    const navigate = useNavigate();
    const [_, action, isPending] = useActionState(request, initialState);

    const formAction = (formData) => {
        console.log(formData, 'formData')
        const values = getValuesFromFormData<typeof initialState>(formData, initialState);

        startTransition(() => {
            action({
                ...values,
            });

            navigate('/homepage');
        })
    }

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
                        >
                            Sign in
                        </Button>
                    </Flex>
                    {isPending && <p>Loading...</p>}

                </Flex>
            </form>
        </div>
    )
}