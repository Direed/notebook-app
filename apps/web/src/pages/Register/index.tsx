import {startTransition, useActionState} from "react";
import {Button, Flex, Heading, Input, Image, Span} from "@chakra-ui/react";

import styles from './styles.module.css';
import {getValuesFromFormData} from "@utils/getValuesFromFormData.ts";
import {Link} from "react-router";
import {register} from "@/api/auth.ts";

const initialState = {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    phone: '',
    dateOfBirth: '',
};

const request = async (_, values) => {
    await register(values);
}

export default function Register(){
    const [_, action, isPending] = useActionState(request, initialState);

    const formAction = (formData) => {
        console.log(formData, 'formData')
        const values = getValuesFromFormData<typeof initialState>(formData, initialState);

        startTransition(() => {
            action({
                ...values,
            });
        })
    }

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
                        >
                            Sign up
                        </Button>
                    </Flex>
                    {isPending && <p>Loading...</p>}

                </Flex>
            </form>
        </div>
    )

}