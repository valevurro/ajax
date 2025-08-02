axios.get("https://flynn.boolean.careers/exercises/api/random/word")

.then(response => {
    console.log(response);

    const result = response.data;

    console.log(result);
  });


const randomWorldsApiEndpoint = 'https://flynn.boolean.careers/exercises/api/random/word';
