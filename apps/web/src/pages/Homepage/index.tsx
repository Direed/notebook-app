import styles from "./styles.module.css";
import {useEffect, useState, useTransition} from "react";
import {Button, Heading} from "@chakra-ui/react";
import {createDefaultFileSystem, getDefaultFileSystem} from "@/api/fileSystems";
import type {IFileSystemEntity} from "@pages/Homepage/types.ts";
import Entity from "./components/Entity";
import addingEntityRecursively from "@utils/addingEntityRecursively.ts";
import {getFilesToSystem} from "@/api/files.ts";

const delay = new Promise(resolve => setTimeout(resolve, 2000));

export default function Homepage(){
    const [isLoading, startTransition] = useTransition();
    const [fileSystem, setFileSystem] = useState(null);
    const [structure, setStructure] = useState<IFileSystemEntity>({
        name: 'root',
        type: 'folder',
        children: []
    });

    console.log(structure, 'structure')

    useEffect(() => {
        const abortController = new AbortController();
        startTransition(async () => {
            try {
                await delay;
                const fileSystem = await getDefaultFileSystem({ signal: abortController.signal });

                if(fileSystem?.id) {
                    console.log(fileSystem, 'file system')
                    const entities = await getFilesToSystem(fileSystem?.id);

                    setStructure((prevState) => ({
                        ...prevState,
                        children: [...entities],
                    }))
                }
                startTransition(() => {
                    setFileSystem(fileSystem);
                })
            } catch (e) {
                console.log(e, 'e in file system')
            }
        })

        return () => {
            abortController.abort();
        };
    }, [])


    const handleAddEntity = (
        name: IFileSystemEntity["name"],
        type: IFileSystemEntity["type"],
        parent: IFileSystemEntity["parent"],
        parent_id: IFileSystemEntity["parent_id"],
    ) => {
        setStructure((prev) => ({
            ...addingEntityRecursively(prev, {
                name,
                type,
                children: [],
                parent,
                parent_id,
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

    if(!fileSystem) {
        return (
            <div className={styles.emptyLayout}>
                <div className={styles.creationLayout}>
                    <Heading>
                        Please to start create your first file system
                    </Heading>
                    <Button
                        onClick={() => {
                            startTransition(async () => {
                                await delay;
                                const fileSystem = await createDefaultFileSystem();

                                startTransition(() => {
                                    setFileSystem(fileSystem);
                                })
                            })
                        }}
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
                    system={fileSystem}
                    name={structure.name}
                    type={structure.type}
                    entityChildren={structure.children}
                    handleAddEntity={(name, type, parent, parent_id) => handleAddEntity(name, type, parent, parent_id)}
                />
            </div>
            <div className={styles.viewer}>

            </div>
        </div>
    )
}