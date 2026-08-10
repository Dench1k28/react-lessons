import {useEffect} from "react";
import {useAppDispatch, useAppSelector} from "../redux/store.ts";
import type {IPost} from "../models/IPost.ts";
import {postAction} from "../redux/slices/PostSlice.ts";


export const PostsPage  = () => {
    const dispatch = useAppDispatch();
    const posts = useAppSelector((state) => state.postStoreSlice.posts);
    useEffect(()=>{
        dispatch(postAction.loadPosts());
    },[])

    return(
        <>
            {posts.map((post:IPost) => (<div key={post.id}>{post.title}</div>))}
        </>
    )
}