import {startTransition, useActionState} from "react";
import {Button, Flex, Heading, Input, Image, Span} from "@chakra-ui/react";

import styles from './styles.module.css';
import {apiService} from "@/api/api.ts";
import {getValuesFromFormData} from "@utils/getValuesFromFormData.ts";
import {Link} from "react-router";

const initialState = {
    firstName: 'Anton',
    lastName: 'Vyhrest',
    email: 'test@test.com',
    password: '1111',
    phone: '+38034534565',
    dateOfBirth: '02-01-2001',
};

const request = async (_, values) => {

    const res = await apiService('POST', 'http://localhost:3000/auth/registration', values);

    console.log(res);
}

export default function Register(){
    const [form, action, isPending] = useActionState(request, initialState);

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