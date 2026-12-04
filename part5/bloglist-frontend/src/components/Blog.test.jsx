import { render, screen } from "@testing-library/react";
import Blog from "./Blog";
import userEvent from "@testing-library/user-event";
import { describe, expect, test } from "vitest";
import BlogForm from "./BlogForm";
import { MemoryRouter } from "react-router-dom";

const initialBlog = {
    title: "<Blog /> renders only `title` and `author` only by default",
    author: "Bailan jer",
    likes: "12",
    url: "https://bailan-jer.com",
    user: {
        username: "mlukkai",
        name: "Matti Luukkainen",
        id: "6ae85c638d9add3f2c76b718",
    },
};

describe("<Blog /> renders with `title`, `url`, `likes` and `author` for ", () => {
    test.only("unauthenticated user", () => {
        render(
            <MemoryRouter>
                <Blog
                    deleteBlog={console.log("deleteBlog")}
                    incrementLike={console.log("increment like")}
                    blog={initialBlog}
                    user={null}
                />
            </MemoryRouter>
        );
        screen.getByText(initialBlog.title, { exact: false });
        screen.getByText(initialBlog.url, { exact: false });
        screen.getByText(initialBlog.likes, { exact: false });
        screen.getByText(initialBlog.author, { exact: false });
    });

    test("authenticated user", () => {
        render(
            <Blog
                deleteBlog={console.log("deleteBlog")}
                incrementLike={console.log("incrementLike")}
                blog={initialBlog}
                user={initialBlog.user}
            />,
        );
        screen.getByText(initialBlog.title, { exact: false });
        screen.getByText(initialBlog.url, { exact: false });
        screen.getByText(initialBlog.likes, { exact: false });
        screen.getByText(initialBlog.author, { exact: false });
    });
});

test("<Blog /> `incrementBlog` event handler is called twice when `like` button is pressed twice", async () => {
    const user = userEvent.setup();
    const mockIncrementLike = vi.fn().mockResolvedValue("success");

    render(
        <Blog
            blog={initialBlog}
            incrementLike={mockIncrementLike}
            deleteBlog={() => {
                console.log("delete blog");
            }}
            user={initialBlog.user}
        />,
    );

    const showButton = screen.getByText("show");
    await user.click(showButton);

    const likeButton = screen.getByText("Like", { exact: false });

    await user.click(likeButton);
    await user.click(likeButton);

    expect(mockIncrementLike.mock.calls).toHaveLength(2);
});

describe("<BlogForm /> component's, ", () => {
    test("createBlog is called when a new blog is created", async () => {
        const user = userEvent.setup();
        const mockCreateBlog = vi.fn().mockResolvedValue("success");
        const title = "react element";
        const author = "bailan jer";
        const url = "https://bailan-jer.com";

        render(<BlogForm createBlog={mockCreateBlog} />);

        const titleField = screen.getByLabelText("title");
        const authorField = screen.getByLabelText("author");
        const urlField = screen.getByLabelText("url");
        const createBlogButton = screen.getByText("create");

        await user.type(titleField, title);
        await user.type(authorField, author);
        await user.type(urlField, url);
        await user.click(createBlogButton);

        expect(mockCreateBlog.mock.calls).toHaveLength(1);
    });

    test("`title`, `author` and `url` fields are supplied correctly to createBlog", async () => {
        const user = userEvent.setup();
        const mockCreateBlog = vi.fn().mockResolvedValue("success");
        const title = "react element";
        const author = "bailan jer";
        const url = "https://bailan-jer.com";

        render(<BlogForm createBlog={mockCreateBlog} />);

        const titleField = screen.getByLabelText("title");
        const authorField = screen.getByLabelText("author");
        const urlField = screen.getByLabelText("url");
        const createBlogButton = screen.getByText("create");

        await user.type(titleField, title);
        await user.type(authorField, author);
        await user.type(urlField, url);
        await user.click(createBlogButton);

        expect(mockCreateBlog.mock.calls).toHaveLength(1);
        const {
            title: receivedTitle,
            author: receivedAuthor,
            url: receivedUrl,
        } = mockCreateBlog.mock.calls[0][0];
        expect(receivedTitle).toBe(title);
        expect(receivedAuthor).toBe(author);
        expect(receivedUrl).toBe(url);
    });
});
