const scores = [45, 80, 32, 90, 65, 20, 
    75];

    const passedScores = 
    scores.filter(function(number){
        return number > 60;
    });
    console.log(passedScores);



    const price = [100, 250, 80, 400, 150, 50];

    const result = 
    price.filter(function(number) {
        return number < 200;
    });
    console.log(result);



    const numbers = [5, 12, 18, 30, 7, 42];

    const result1 = 
    numbers.filter(function(number) {
        return number >10 && number <30;
    });
    console.log(result1);



    const product = [120, 450, 80, 250, 600, 150,
        300];

        const filteredProducts =
        product.filter(function(number){
            return number >= 150 && number < 400;
        });
        console.log(filteredProducts);