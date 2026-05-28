import { supabase } from "./supabase";

let currUserId = null;

export async function SignIn({ email, password }) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw error;
  console.log(data);
  return data;
}

/////geting the currently Loged user
export async function getUser() {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) return null;

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) throw new Error("Error getting user");

  const { data: profile, error: profileError } = await supabase
    .from("user")
    .select("*")
    .eq("userId", user.id)
    .single();
  currUserId = user.id;
  if (profileError) throw new Error("Error getting profile");

  return { user, profile };
}

/////Sign Out the user

export async function logOut(message) {
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error("There is an error on loging out the user");
  return message || "Logged out successfully";
}

////Uplaod Profile
export async function uploadFile(file) {
  const fileName = `${Date.now()}-${file.name}`;
  const filePath = `avatars/${fileName}`;

  const { error } = await supabase.storage
    .from("Profile")
    .upload(filePath, file);

  if (error) throw new Error(error.message);

  const { data } = supabase.storage.from("Profile").getPublicUrl(filePath);

  return data.publicUrl;
}

////Create new users
export async function signUpNewUser({
  email,
  password,
  fullName,
  role,
  avater,
}) {
  let avatarUrl = null;

  if (avater) {
    avatarUrl = await uploadFile(avater);
  }
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        role,
        fullName,
        avatar: avatarUrl,
      },
    },
  });

  if (error) throw new Error(error.message);

  const user = data.user;

  await supabase.from("user").insert({
    email: user.email,
    role,
    name: fullName,
    userId: user.id,
    avatar: avatarUrl,
  });

  return { data };
}

/////get user to render on the suer table

export async function getUsers() {
  const { data: user, error } = await supabase
    .from("user")
    .select("userId,name, email, role,avatar");
  if (error) throw new Error("there was an error on getting the users");

  return user;
}
/////Deleting selected user
export async function deleteUser(id) {
  const { error } = await supabase.from("user").delete().eq("userId", id);
  if (error) throw new Error("there wan an error on deleting the user");
}

/////Geting all Books
export async function getBooks() {
  const { data, error } = await supabase.from("Books").select(`
      *,
      categories(
        name
      )
    `);

  if (error) {
    console.error(error);
    throw new Error(error.message);
  }

  return data;
}
/////GET SINGLE BOOK
export async function getBook(id) {
  if (!id || isNaN(id)) return null;
  const { data: book, error } = await supabase
    .from("Books")
    .select(
      `*, categories!Books_category_id_fkey (
        id,
        name
      )`,
    )
    .eq("id", id)
    .single();

  if (error) {
    console.error(error);
    throw new Error(error.message);
  }
  return book;
}
/////Search Book by name
export async function getBookByName(searchTerm) {
  const { data, error } = await supabase
    .from("Books")
    .select("*")
    .ilike("name", `%${searchTerm}%`);

  if (error) throw error;
  return data;
}
let imageUrl = null;
export async function editBook({ id, bookname, image }) {
  if (image) {
    const fileName = `${Date.now()}-${image.name}`;
    const filePath = `avatars/${fileName}`;

    await supabase.storage.from("Books").upload(filePath, image);

    const { data } = supabase.storage.from("Books").getPublicUrl(filePath);
    imageUrl = data.publicUrl; // ✅ assign, don't return
  } else {
    const { data: existing } = await supabase
      .from("Books")
      .select("bookImage")
      .eq("id", id)
      .single();

    imageUrl = existing.bookImage;
  }

  const { data, error } = await supabase
    .from("Books")
    .update({ book_name: bookname, bookImage: imageUrl })
    .eq("id", id)
    .select();

  if (error) {
    console.error(error);
    throw new Error(error.message);
  }
  return data;
}
export async function uploadBookImg(file) {
  const fileName = `${Date.now()}-${file.name}`;
  const filePath = `${fileName}`;

  const { error } = await supabase.storage.from("Books").upload(filePath, file);

  if (error) throw new Error(error.message);

  const { data } = supabase.storage.from("Books").getPublicUrl(filePath);

  return data.publicUrl;
}

// Get category id from category name
async function addCatagory(categoryName) {
  const { data, error } = await supabase
    .from("categories")
    .insert([{ name: categoryName }])
    .select()
    .single();

  if (error) throw new Error(`Category insert failed: ${error.message}`);

  return data.id;
}

// Adding new books
export async function AddNewBook({
  bookname,
  isbn,
  qty,
  price,
  image,
  catagory,
}) {
  const imageUrl = await uploadBookImg(image[0]);
  const category_id = await addCatagory(catagory);

  const { data, error } = await supabase.from("Books").insert([
    {
      book_name: bookname,
      isbn: Number(isbn),
      qty: Number(qty),
      price: parseFloat(price),
      category_id,
      bookImage: imageUrl,
      date_added: new Date().toISOString(),
    },
  ]).select(`
      *,
      categories!Books_category_id_fkey (
        id,
        name
      )
    `);

  if (error) throw new Error(error.message); // 👈 show actual error message

  return { data };
}
/////GETTING ALL STOCK IN
export async function getStockin() {
  const { data, error } = await supabase.from("stockIn").select(`
      id,
      qty_added,
      created_at,

      book_id (
        book_name
      ),

      user_id (
        name
      )
    `);

  if (error) {
    throw new Error("There was an Error in getting the Stock in");
  }

  return data;
}

////Updating Qty(inBook,and stock in)
export async function updateQty({ id, newQty, previous_qty, qty_added }) {
  const { data, error } = await supabase
    .from("Books")
    .update({ qty: newQty })
    .eq("id", id)
    .select();
  await supabase.from("Transactions").insert({
    book_id: id,
    type: "stock-in",
    qty: qty_added,
    action_by: currUserId,
    created_at: new Date(),
  });
  if (error) {
    console.error(error);
    throw new Error("Failed to update book quantity");
  }

  const { error: stockError } = await supabase.from("stockIn").insert([
    {
      book_id: id,
      user_id: currUserId,
      qty_added,
      previous_qty,
      new_qty: newQty,
    },
  ]);

  if (stockError) {
    console.error(stockError);
    throw new Error("Failed to insert stock log");
  }

  return data;
}

/////Getting all stock out
// export async function getStockOut() {
//   const { data: stockOut, error } = await supabase.from("stockOut").select(`id,
//       qty_removed,
//       created_at,

//       book_id (
//         book_name
//       ),

//       user_id (
//         name
//       )
//     `);
//   if (error) {
//     throw new Error("Failed to insert stock log");
//   }
//   console.log(stockOut);
//   return stockOut;
// }

////Remove From stock
export async function removeStock({
  id,
  newQty,
  previous_qty,
  qty_removed,
  reason,
}) {
  const { error: transactionError } = await supabase
    .from("Transactions")
    .insert({
      book_id: id,
      type: "stock-out",
      qty: qty_removed,
      action_by: currUserId,
      created_at: new Date(),
    });

  if (transactionError) {
    console.error("Transaction error:", transactionError);
    throw new Error("Failed to insert transaction log");
  }

  const { error: stockError } = await supabase.from("stockOut").insert([
    {
      book_id: id,
      user_id: currUserId,
      qty_removed,
      previous_qty,
      new_qty: newQty,
      reason, // 👈 must exactly match enum value e.g. "sale" "damage" "return"
    },
  ]);

  if (stockError) {
    console.error("stockOut error details:", stockError); // will show exact enum mismatch
    throw new Error("Failed to insert stock out log");
  }
}

//////Getting Transaction Data
export async function getTransaction() {
  let { data: Transactions, error } = await supabase
    .from("Transactions")
    .select(
      `
      id,
      type,
      qty,
      created_at,
      Books:book_id (
        book_name
      ),
      Users:action_by (
        name
      )
    `,
    )
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error("there was an error on getting transaction");
  }

  return Transactions;
}
// export async function getMe() {
//   const token = localStorage.getItem("token");
//   if (!token) return null;

//   const response = await fetch("http://localhost:5000/api/auth/me", {
//     headers: { Authorization: `Bearer ${token}` },
//   });

//   const data = await response.json();
//   if (!response.ok) throw new Error(data.message);
//   console.log(data);
//   return data.user;
// }

// getMe();
// import { getStockOut } from "./stockOut/getStockOut";

// export async function getSales() {
//   const stockOut = await getStockOut();
//   const sales = stockOut.filter((item) => item.reason === "sale");
//   console.log(sales);
//   return sales;
// }

// getSales();
