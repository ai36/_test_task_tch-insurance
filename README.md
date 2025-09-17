# _test_task_tch-insurance

#### Andrei Fedorov ([https://github.com/ai36](https://github.com/ai36))

## Car Insurance LP
[GitHub-repo link](https://github.com/ai36/_test_task_tch-insurance)\
[Demo link](https://test-task-tch-insurance.vercel.app/)

## Setup

### Installation

```sh
npm i
```

### Run in dev mode

```sh
npm run dev
```

### Run in production mode

```sh
npm run build && npm start
```

## Time

|Stage       |Time        |
|------------|------------|
 Init        | 0.5 h
 Hero        | 2.5 h
 Reviews     | 1.5 h
 Highlighted | 1 h
 Footer      | 0.5 h
 Adaptive    | 0.5 h
 README.md   | 0.5 h

## Lighthouse

![lighthouse.jpg](https://snipboard.io/IGeOWY.jpg)

## Trade-offs / Decisions

1. The layout only has one 1440 viewport. I designed the look myself.
2. The input field validation is very basic; it can always be improved.
3. Unfortunately, the layout contains a bunch of strange, unrelated dimensions, as well as fractional dimensions. Therefore, the CSS variable system looks a bit clunky.
4. I'm not sure the implemented pixel-perfect level is sufficient. A more perfect match would simply require more time.