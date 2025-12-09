const extractHashtags = (post) => {
   const words = post.split(" ");

  const hashtags = [];

  for (let i = 0; i < words.length; i++) {
    const word = words[i];

    
    if (word.startsWith("#") && word.length > 1) {
      hashtags.push(word);
    }
  }

  return hashtags;
};

console.log(extractHashtags("Love this #coding bootcamp! #javascript #WebDev"));


console.log(extractHashtags("No hashtags here"));


console.log(extractHashtags("#First word #last-word and #middle123 word"));

