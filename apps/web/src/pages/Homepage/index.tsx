import styles from "./styles.module.css";
import {useEffect, useState, useTransition} from "react";
import {Button, Heading} from "@chakra-ui/react";
import { getDefaultFileSystem } from "@/api/fileSystems";
import type {IFileSystemEntity} from "@pages/Homepage/types.ts";
import Entity from "./components/Entity";
import addingEntityRecursively from "@utils/addingEntityRecursively.ts";

const delay = new Promise(resolve => setTimeout(resolve, 2000));

export default function Homepage(){
    const [isLoading, startTransition] = useTransition();
    const [fileSystems, setFileSystems] = useState(null);
    const [structure, setStructure] = useState<IFileSystemEntity>({
        name: 'root',
        type: 'folder',
        children: []
    });

    useEffect(() => {
        startTransition(async () => {
            try {
                await delay;
                const fileSystem = await getDefaultFileSystem();

                startTransition(() => {
                    setFileSystems(fileSystem);
                })
            } catch (e) {
                console.log(e, 'e in file system')
            }
        })
    }, [])

    const handleAddEntity = (
        name: IFileSystemEntity["name"],
        type: IFileSystemEntity["type"],
        parent:IFileSystemEntity["parent"]
    ) => {
        setStructure((prev) => ({
            ...addingEntityRecursively(prev, {
                name,
                type,
                children: [],
                parent,
            })
        }))
    }

    if(isLoading) {
        return (
            <div className={styles.emptyLayout}>
                <Heading>
                    Loading your default file system...
                </Heading>
            </div>
        )
    }

    if(!fileSystems) {
        return (
            <div className={styles.emptyLayout}>
                <div className={styles.creationLayout}>
                    <Heading>
                        Please to start create your first file system
                    </Heading>
                    <Button
                        loading={isLoading}
                        loadingText="Creating file system..."
                    >
                        Create file system
                    </Button>
                </div>
            </div>
        )
    }


    return (
        <div className={styles.layout}>
            <div className={styles.fileSystem}>
                <Heading size='md'>File system:</Heading>
                <Entity
                    name={structure.name}
                    type={structure.type}
                    entityChildren={structure.children}
                    handleAddEntity={(name, type, parent) => handleAddEntity(name, type, parent)}
                />
            </div>
            <div className={styles.viewer}>

            </div>
        </div>
    )
}